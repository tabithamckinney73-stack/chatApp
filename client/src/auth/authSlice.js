import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import authService from "./authService";

const initialState = {
	loading: false,
	isLoggedIn: false,
	user: {
		id: "",
		firstName: "",
		lastName: "",
		email: "",
		username: "",
		password: "",
		avatar: "",
		securityQuestion: "",
		securityQuestionAnswer: "",
		roles: [],
		tokens: []
	},
	showLogoutModal: false,
	formError: false
};

export const login = createAsyncThunk("auth/login", async (loginForm) => {
	const response = await authService.login(loginForm);
	return response.data;
});

export const me = createAsyncThunk("auth/me", async (token) => {
	const response = await authService.me(token);
	return response.data;
});

export const logout = createAsyncThunk("auth/logout", async (token) => {
	const response = await authService.logout(token);
	return response.data;
});

const authSlice = createSlice({
	name: "auth",
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(login.pending, (state, action) => {
				state.loading = true;
			})
			.addCase(login.fulfilled, (state, action) => {
				state.loading = false;
				state.formError = false
				state.isLoggedIn = true;
				state.user = action.payload.user;
				sessionStorage.setItem("token", action.payload.token);
			})
			.addCase(login.rejected, (state, action) => {
				state.formError = true;
				state.loading = false;
				// Handle error state
			})

			.addCase(me.pending, (state, action) => {
				state.loading = true;
			})
			.addCase(me.fulfilled, (state, action) => {
				state.loading = false;
				state.isLoggedIn = true;
				state.user = action.payload.user;
			})
			.addCase(me.rejected, (state, action) => {
				state.loading = false;
				// Handle error state
			})

			.addCase(logout.pending, (state, action) => {
				state.loading = true;
			})
			.addCase(logout.fulfilled, (state, action) => {
				state.loading = false;
				state.isLoggedIn = false;
				sessionStorage.removeItem("token");
				sessionStorage.removeItem("location");
			})
			.addCase(logout.rejected, (state, action) => {
				state.loading = false;
				// Handle error state
				console.log(action.error)
			});
	}
});

export const { increment, decrement, incrementByAmount } = authSlice.actions;
export default authSlice.reducer;
