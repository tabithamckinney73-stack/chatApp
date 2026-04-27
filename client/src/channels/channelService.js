import axios from "axios"
import { banUserInChannel } from "./channelSlice";

const channelService = {
	getAllChannels: async (token) => {
		return await axios.get(`${import.meta.env.VITE_API_SERVER_URL}/channel`, {
			headers: { Authorization: `Bearer ${token}` }
		});
	},
	markChannelRead: async (channelName, userId, token) => {
		return await axios.post(
			`${import.meta.env.VITE_API_SERVER_URL}/channel/mark-read`,
			{ channelName, userId },
			{ headers: { Authorization: `Bearer ${token}` } }
		);
	},
	banUserInChannel: async(channelName, targetUserId, reason, token) => {
		return await axios.post(`${import.meta.env.VITE_API_SERVER_URL}/channel/${channelName}/ban`, { targetUserId, reason }, { headers: { Authorization: `Bearer ${token}` } })
	}
};

export default channelService