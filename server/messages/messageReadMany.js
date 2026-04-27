import channelModel from "../channels/channelModel.js";

const messageReadMany = async (req, res) => {
  const { channelName } = req.params
	try {
		// Get Channel by name and messages
		const channel = await channelModel.findOne({ name: channelName }, { name: 1, messages: 1, user: 1 });
		res.status(200).json({ success: true, channel });
	} catch (err) {
		console.log(err);
		res 
			.status(500)
			.json({ success: false, messages: {}, channel: "There was an error" });
	}
};

export default messageReadMany;
