import Conversation from "./conversationModel.js";

const getConversationMessages = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const currentUserId = req.user._id

    // Make sure the conversation exists and the user is a participant
    const conversation = await Conversation.findOne({ _id: conversationId,
      participants: currentUserId
    })

    if (!conversation) {
      return res.status(404).json({success: false, message: "Conversation not for or access denied"})
    }

    res.status(200).json({ success: true, messages: conversation.messages})
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching DM messages"})
  }
}

export default getConversationMessages