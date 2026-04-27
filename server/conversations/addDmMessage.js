import Conversation from "./conversationModel.js";
import userModel from "../users/userModel.js";
import { io } from "../socket.js"

const addDmMessage = async (req, res) => {
  try {
    const { conversationId, text } = req.body;
    const senderId = req.user._id
    console.log("!!!!!!!!!!!!ADD MEESSAGE", text, senderId, conversationId)

    if (!conversationId || !text || !senderId) {
      return res.status(400).json({ success: false, message: "ConversationId, text, and senderId are required." })
    }

    // 1. Global ban check
    const dbUser = await userModel.findById(senderId).lean()
    if (!dbUser) {
      return res.status(404).json({ success: false, message: "User not found." })
    }

    if (dbUser.status === "banned") {
      return res.status(403).json({ success: false, message: "Your account is banned. You are no longer authorized to send messages." })
    }

    // 2. Load conversation with participants + bannedUsers
    const conversation = await Conversation.findById(conversationId).select("participants bannedUsers").lean()

    if (!conversation) {
      return res.status(404).json({ success: false, message: "Conversation not found." })
    }

    // 3. Check that sender is a participant
    const isParticipant = conversation.participants.some((p) => p.toString() === senderId.toString())

    if (!isParticipant) {
      return res.status(403).json({ success: false, message: "You are not a participant in this conversation." })
    }

    // 4. Check per-conversation ban
      // If bannedUsers: [ObjectId]
      const isBannedInDm = conversation?.bannedUsers?.some((entry) => entry.user.toString() === senderId.toString())


    if (isBannedInDm) {
      return res.status(403).json({ success: false, message: "You are banned from sending messages in this conversation" })
    }

    const newMessage = {
      message: text,
      sender: senderId,
      createdAt: new Date()
    }

    const updatedConversation = await Conversation.findOneAndUpdate(
			{ _id: conversationId },
			{ $push: { messages: newMessage } },
			{ new: true }
		).populate("participants").populate("messages.sender");
			
    

    console.log("******************", updatedConversation)

    if(!updatedConversation) {
      return res.status(404).json({ success: false, message: "Conversation not found"})
    }

    // io.on("connection", (socket) => {
		// 	socket.on("joinConversation", (conversationId) => {
		// 		socket.join(conversationId);
		// 	});
		// });
		// In addDmMessage controller, after saving:
		io.emit("message:new", {
      conversationId,
      message: updatedConversation.messages.at(-1)
    })
    res.status(200).json({ success: true, conversation: updatedConversation,
      message: newMessage
    })
  } catch (err){
    console.log(err)
    res.status(500).json({ success: false, message: "There was an error"})
  }
}

export default addDmMessage