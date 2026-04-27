import userChannelRead from "./userChannelRead.js"

const markChannelRead = async (req, res) => {
  try {

    const userId = req.user._id
    const  { channelName } = req.body

    const lastReadAt = new Date ()

    const response = await userChannelRead.updateOne(
      { userId, channelName },
      { $set: { lastReadAt: new Date() } },
      { upsert: true}
    );



    console.log("markChannelRead", channelName, userId, lastReadAt)
    res.json({ success: true, channelName, userId, lastReadAt });
  } catch (err) {
    console.log(err)
    res.status(500).json({ success: false })
  }
}

export default markChannelRead