import Conversation from "./conversationModel.js";

const banUserInConversation = async (req, res) => {
  try {
    const { conversationId } = req.params
    const { targetUserId, reason } = req.body
    const actingUser = req.user

    const conversation = await Conversation.findById(conversationId).select("participants bannedUsers").lean()

    if (!conversation) {
      return res.status(404).json({ success: false, message: "Conversation not found"})
    }

    const isParticipant = conversation.participants.some((p) => p.toString() === actingUser._id.toString())

    if (!isParticipant) {
      return res.status(403).json({ success: false, message: "You are not a participant in this conversation"})
    }

    const targetIsParticipant = conversation.participants.some((p) => p.toString() === targetUserId.toString())

    if (!targetIsParticipant) {
      return res.status(400).json({ success: false, message: "Target user is not part of this conversation" })
    }

    await Conversation.findByIdAndUpdate(
      conversationId,
      { $addToSet: {
      bannedUsers: {
        user: targetUserId,
        bannedBy: actingUser._id,
        reason: reason || "",
        bannedAt: new Date()
      }
    }})

     return res.json({
      success: true,
      message: "User banned from this conversation"
    });
  } catch (err) {
    console.log(err)
    return res.status(500).json({ success: false, message: "There was an error" })
  }
}

export default banUserInConversation