import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import userService from "./userService";

const initialState = {
	loading: false,
	isLoggedIn: false,
	user: {
		userId: 0,
		firstName: "",
		lastName: "",
		email: "",
		username: "",
		avatar: "",
		securityQuestion: "",
		securityQuestionAnswer: "",
		roles: [],
		status: ""
	},
	users: [
		{
			userId: 0,
			firstName: "",
			lastName: "",
			email: "",
			username: "",
			avatar: "",
			securityQuestion: "",
			securityQuestionAnswer: "",
			roles: [],
			status: ""
		}
	],
	forgotPasswordStage: 1,
	securityQuestion: "",
	answer: "",
	newPasswordText: "",
	byId: {},
	allIds: []
};

export const getAllUsers = createAsyncThunk(
	"users/getAllUsers",
	async ({ token }) => {
		const response = await userService.getAllUsers(token);
		return response.data;
	}
);

export const createUser = createAsyncThunk(
	"users/createUser",
	async ({ signUpForm }) => {
		const response = await userService.createUser(signUpForm);
		console.log(response.data);
		return response.data;
	}
);

export const findUserAccount = createAsyncThunk("users/findAccount", async ({ email }) => {
	console.log(email)
	const response = await userService.findUserAccount(email)
	console.log(response.data)
	return response.data
})

export const checkAnswer = createAsyncThunk("/users/checkAnswer", async({ email, answer }) => {
	console.log(email, answer)
	const response = await userService.checkAnswer(email, answer)
	console.log(response.data)
	return response.data;
})

export const setNewPassword = createAsyncThunk("/users/newPassword", async ({ email, newPassword}) => {
	console.log(email, newPassword)
	const response = await userService.setNewPassword(email, newPassword)
	console.log(response.data)
	return response.data
})

export const banUserGlobally = createAsyncThunk("users/banUserGlobally", async ({ targetUserId, reason, token }) => {
	console.log(targetUserId, reason, token)
	const response = await userService.banUserGlobally(targetUserId, reason, token)
	console.log(response.data)
	return response.data;
})

const userSlice = createSlice({
	name: "users",
	initialState,
	reducers: {
		userLogin(state, action) {
			state.users = action.payload;
		}
	},
	extraReducers: (builder) => {
		builder
			// Get all users
			.addCase(getAllUsers.pending, (state, action) => {
				state.loading = true;
			})
			.addCase(getAllUsers.fulfilled, (state, action) => {
				state.loading = false;
				state.users = action.payload.users;
			})
			.addCase(getAllUsers.rejected, (state, action) => {
				state.loading = false;
				// Handle error state
			})
			// Get all users
			.addCase(createUser.pending, (state, action) => {
				state.loading = true;
			})
			.addCase(createUser.fulfilled, (state, action) => {
				state.loading = false;
				state.users = action.payload.users;
			})
			.addCase(createUser.rejected, (state, action) => {
				state.loading = false;
				// Handle error state
			})
			// Find User Account
			.addCase(findUserAccount.pending, (state, action) => {
				state.loading = true;
			})
			.addCase(findUserAccount.fulfilled, (state, action) => {
				state.loading = false;
				state.forgotPasswordStage = 2;
				state.email = action.payload.email;
				state.securityQuestion = action.payload.securityQuestion;
			})
			.addCase(findUserAccount.rejected, (state, action) => {
				state.loading = false;
				// Handle error state
			})
			// check given answer to answer in User Account
			.addCase(checkAnswer.pending, (state, action) => {
				state.loading = true;
			})
			.addCase(checkAnswer.fulfilled, (state, action) => {
				state.loading = false;
				state.forgotPasswordStage = 3;
				state.answer = action.payload.answer;
			})
			.addCase(checkAnswer.rejected, (state, action) => {
				state.loading = false;
				state.forgotPasswordStage = 1;
				// Handle error state
			})
			// Set new password to User Account
			.addCase(setNewPassword.pending, (state, action) => {
				state.loading = true;
			})
			.addCase(setNewPassword.fulfilled, (state, action) => {
				state.loading = false;
				state.forgotPasswordStage = 1;
			})
			.addCase(setNewPassword.rejected, (state, action) => {
				state.loading = false;
				state.forgotPasswordStage = 1;
				// Handle error state
			})
			.addCase(banUserGlobally.pending, (state, action) => {
				state.loading = true;
			})
			.addCase(banUserGlobally.fulfilled, (state, action) => {
				state.loading = false;
				const updated = action.payload
				state.byId[updated._id] = updated
				if (!state.asslIds.includes(updated._id)) {
					state.allIds.push(updated._id)
				}
			})
			.addCase(banUserGlobally.rejected, (state, action) => {
				state.loading = false;
				// Handle error state
			});
	}
});

export const { userLogin } = userSlice.actions;
export default userSlice.reducer;
