import axios from "axios"

const userService =  {
	createUser: async (signUpForm) => {
		return await axios.get(`${import.meta.env.VITE_API_SERVER_URL}/users/`, signUpForm)
	},
  getAllUsers: async (token) => {
		return await axios.get(
			`${import.meta.env.VITE_API_SERVER_URL}/users`,
			{ headers: { Authorization: `Bearer ${token}` } }
		);
	},
	findUserAccount: async (email) => {
		console.log(email)
		return await axios.post(`${import.meta.env.VITE_API_SERVER_URL}/users/find`, {email})
	},
	checkAnswer: async (email, answer) => {
		console.log(email, answer)
		return await axios.post(`${import.meta.env.VITE_API_SERVER_URL}/users/check`, {email, securityQuestionAnswer: answer})

	},
	setNewPassword: async (email, newPassword) => {
		console.log(email, newPassword)
		return await axios.post(
			`${import.meta.env.VITE_API_SERVER_URL}/users/change`,
			{ email, newPassword }
		);
	},
	banUserGlobally: async (targetUserId, reason, token) => {
		console.log(targetUserId, reason, token)
		return await axios.post(`${import.meta.env.VITE_API_SERVER_URL}/users/admin/ban`, { targetUserId, reason }, { headers: { Authorization: `Bearer ${token}` } })
	}
}

export default userService;