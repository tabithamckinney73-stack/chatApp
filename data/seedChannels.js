import "dotenv/config";
import axios from "axios";
import data from "./channelData.json" with { type: "json" };

let interval = null;
let index = 0;

const createChannel = async () => {
	if (index < data.length) {
		const response = await axios.post(
			`${process.env.SERVER_URL}/channel/`,
			data[index]
		);
		index++;
	} else {
		clearInterval(interval);
	}
};
interval = setInterval(createChannel, 1000);
