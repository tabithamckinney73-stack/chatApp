import channelModel from "../channels/channelModel.js";
import userModel from "../users/userModel.js";
import { io } from "../socket.js";
import axios from "axios";

const messageCreate = async (req, res) => {
	const { channelName, message } = req.body;
	try {
		const userId = req.user?._id;

		// 1. Ensure we have user id
		if (!userId) {
			console.log(req.user);
			return res
				.status(400)
				.json({ success: false, message: "Missing user information." });
		}

		// 2. Check global account ban
		const dbUser = await userModel.findById(userId).lean();
		if (!dbUser) {
			return res
				.status(404)
				.json({ success: false, message: "User not found." });
		}
		if (dbUser.status === "banned") {
			return res
				.status(403)
				.json({
					success: false,
					message:
						"Your account is banned. You are no longer authorized to send messages to this user/channel"
				});
		}

		// 3. Load channel with bannedUsers
		const channel = await channelModel
			.findOne({ name: channelName })
			.select("name bannedUsers")
			.lean();
		if (!channel) {
			return res
				.status(404)
				.json({ success: false, message: "Channel was not found." });
		}

		// 4. Check per-channel ban
		const isChannelBanned = channel?.bannedUsers?.some((entry) => entry.user.toString() === userId.toString()
		);

		if (isChannelBanned) {
			return res
				.status(403)
				.json({
					success: false,
					message: "You are banned from posting in this channel."
				});
		}

		// 5. User is allowed; createMessage, and push message to channel
		const updatedChannel = await channelModel.findOneAndUpdate(
			{ name: channelName },
			{
				$push: {
					messages: {
						message: message,
						user: {
							id: dbUser._id,
							username: dbUser.username,
							avatar: dbUser.avatar
						}
					}
				}
			},
			{ new: true }
		);
		// get just the message that was added
		const lastUserMessage =
			updatedChannel.messages[updatedChannel.messages.length - 1];
		// emit clean payload: channelName + single message
		io.emit("new-message", { channelName, message: lastUserMessage });
		// is this message meant for a bot?
		const isForBot = message.includes("!mathBot");
		const mathBotContext =
			"Pretend you are a chatbot, answering only questions pertaining to math, and helping users answer math questions.";
		if (isForBot) {
			const response = await axios.post(
				`${process.env.OLLAMA_API_URL}/api/generate`,
				{ model: "gemma2", prompt: `${mathBotContext} ${message}` }
			);
			let responseText = "";
			const responseLines = response.data.split("\n");
			for (const d of responseLines) {
				try {
					const obj = JSON.parse(d);
					responseText += obj.response;
					// console.log(obj)
				} catch (err) {
					console.log("This llama wont hunt");
				}
			}
			console.log("responseText", responseText);
			// Todo get bot's user info
			const botUpdatedChannel = await channelModel.findOneAndUpdate(
				{ name: channelName },
				{
					$push: {
						messages: {
							message: responseText,
							user: {
								_id: dbUser._id,
								username: "mathBot",
								avatar: "mathBot.jpeg"
							}
						}
					}
				},
				{ new: true }
			);
			const lastBotMessage =
				botUpdatedChannel.messages[botUpdatedChannel.messages.length - 1];
			io.emit("new-message", {
				channelName,
				message: lastBotMessage
			});
		}
		res
			.status(200)
			.json({
				success: true,
				channel: updatedChannel,
				message: "messageCreated!"
			});
	} catch (err) {
		console.log(err);
		res
			.status(500)
			.json({ success: false, channel: {}, message: "There was an error" });
	}
};

export default messageCreate;
