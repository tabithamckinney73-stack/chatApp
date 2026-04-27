import conversationModel from "./conversationModel.js"
import userModel from "../users/userModel.js"

const getOrCreateDm = async (req, res) => {
  const { otherUserId } = req.body
  const  currentUserId  = req.user?._id

  console.log("getOrCreateDm",req.user, currentUserId, otherUserId)

  // if (!currentUserId || !otherUserId) {
  //     return res.status(400).json({
  //       success: false,
  //       message: "currentUserId or otherUserId is missing"
  //     });
  //   }
  //   // Optional: verify both users exist
  //   const [currentUser, otherUser] = await Promise.all([
  //     userModel.findById(currentUserId).select("_id").lean(),
  //     userModel.findById(otherUserId).select("_id").lean()
  //   ]);
  //   if (!currentUser || !otherUser) {
  //     return res.status(404).json({
  //       success: false,
  //       message: "One or both users not found"
  //     });
  //   }
  //   // Normalize participants (so A↔B and B↔A are the same DM)
  //   const participantsPair = [
  //     String(currentUserId),
  //     String(otherUserId)
  //   ].sort(); 

  // find existing DM between exactly these two
  let conv = await conversationModel.findOne({ type: "dm", participants: { $all: [ currentUserId, otherUserId ] },
  $expr: {$eq: [{ $size: "$participants"}, 2] } }).populate("participants").populate("messages.sender")

  if (!conv) {
    conv = await conversationModel
			.create({
				type: "dm",
				participants: [currentUserId, otherUserId],
				messages: [],
				bannedUsers: []
			})
  }

   conv = await conv.populate("participants")

  console.log("!!!!!!!!!!!!!!!!!!!!!!!", conv)

  res.status(200).json({ success: true, conversation: conv})
}

export default getOrCreateDm