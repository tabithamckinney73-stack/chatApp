import axios from "axios"
import { getConversation } from "./conversationSlice";

const conversationService = {
  getOrCreateDm: async (otherUserId, currentUserId, token) => {
    console.log(otherUserId, currentUserId, token)
    return await axios.post(
			`${import.meta.env.VITE_API_SERVER_URL}/conversation`,
			{ otherUserId, currentUserId },
			{ headers: { Authorization: `Bearer ${token}` } }
		);
  },
  addDmMessage: async (conversationId, text, senderId, token) => {
    console.log(conversationId, text, token)
    return await axios.post(
			`${import.meta.env.VITE_API_SERVER_URL}/conversation/addChat`,
			{ conversationId, text, senderId },
			{ headers: { Authorization: `Bearer ${token}` } }
		);
  },
  getConversation: async (conversationId, token) => {
    console.log(conversationId, token)
    return await axios.get(`${import.meta.env.VITE_API_SERVER_URL}/conversation/${conversationId}`, { headers: { Authorization: `Bearer ${token}` } })
  },
  banUserInConversation: async (conversationId, targetUserId, reason, token) => {
    console.log(conversationId, targetUserId, reason, token)
    return await axios.post(`${import.meta.env.VITE_API_SERVER_URL}/conversation/${conversationId}/ban`, {targetUserId, reason}, { headers: { Authorization: `Bearer ${token}`}})
  }
}

export default conversationService