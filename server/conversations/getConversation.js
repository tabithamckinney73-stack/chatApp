import Conversation from "./conversationModel.js";

const getConversation = async (req, res) => {
  const { conversationId } = req.params

  const conv = await Conversation.findById(conversationId).populate("participants").populate("messages.sender")

  if (!conv) {
    return res.status(404).json({ success: false, message: "Not Found"})
  }

  res.status(200).json({ success: true, conversation: conv})
}

export default getConversation