import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth/authSlice";
import userReducer from "./users/userSlice";
import channelReducer from "./channels/channelSlice"
import messageReducer from "./messages/messageSlice.js"
import conversationReducer from "./conversations/conversationSlice"

export const store = configureStore({
	reducer: {
		auth: authReducer,
		users: userReducer,
		channels: channelReducer,
		messages: messageReducer,
		conversations: conversationReducer
	}
});
