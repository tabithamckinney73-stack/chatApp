import axios from "axios";

const messageService = {
	getChannelMessages: async (channelName, token) => {
		return await axios.get(`${import.meta.env.VITE_API_SERVER_URL}/message/${channelName}`, {
			headers: { Authorization: `Bearer ${token}` }
		});
	},
	createMessage: async (channelName, token, message, user) => {
		return await axios.post(
			`${import.meta.env.VITE_API_SERVER_URL}/message/`,
			{ channelName, message, user },
			{ headers: { Authorization: `Bearer ${token}` } }
		);
	},
	messageUpdate: async (channelName, messageId, newText, token) => {
		return await axios.post(`${import.meta.env.VITE_API_SERVER_URL}/message/edit`, { channelName, messageId, newText}, { headers: { Authorization: `Bearer ${token}`}})
	}
};

export default messageService;
