import channelModel from "./channelModel.js";
import { hasRole } from "../utils/hasRole.js";

const banUserInChannel = async (req, res) => {
  try {
		const { channelName } = req.params;
		const { targetUserId, reason } = req.body;
		const actingUser = req.user;

		// use helper here
		if (!hasRole(actingUser, "moderator")) {
			return res.status(403).json({
				success: false,
				message: "Only moderators or admins can ban users from channels"
			});
		}

		const channel = await channelModel.findOne({name: channelName}).select("_id name").lean();
		if (!channel) {
			return res.status(404).json({
				success: false,
				message: "Channel not found"
			});
		}
		await channelModel.findOneAndUpdate({ name: channelName}, {
			$addToSet: {
				bannedUsers: {
					user: targetUserId,
					bannedBy: actingUser._id,
					reason: reason || "",
					bannedAt: new Date()
				}
			}
		});
		return res.json({
			success: true,
			message: "User banned from this channel"
		});
	} catch (err) {
		console.error(err);
		return res
			.status(500)
			.json({ success: false, message: "There was an error" });
	}
}

export default banUserInChannel