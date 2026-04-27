import channelModel from "../channels/channelModel.js"
import { io } from "../socket.js"

const messageEdit = async (req, res) => {
  const { channelName, messageId, newText } = req.body

  try {
    const updatedChannel = await channelModel.findOneAndUpdate({ name: channelName, "messages._id": messageId },
      {
        $set: {
          "messages.$.message": newText,
          "messages.$.updatedAt": new Date()
        }
      },
      { new: true }
    );
    
    if(!updatedChannel){
      res.status(404).json({ success: false, message: "Message not found"})
    }

    // Find the updated message
    const updatedMessage = updatedChannel.messages.id(messageId)

    // Emit to all clients so they update in real time
    io.emit("edit-message", {
      channelName,
      message: updatedMessage
    });

    res.json({ success: true, message: updatedMessage })
  } catch (err) {
    console.log(err)
  }
}

export default messageEdit 