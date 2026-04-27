import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import messageService from "./messageService";

const initialState = {
	loading: false,
	channelName: "",
	parentId: null,
	parentType: null,
	messages: []
};

// CHANNELS THUNKS
export const getChannelMessages = createAsyncThunk("messages/getChannelMessages",async ({ channelName, token }) => {
		
		const response = await messageService.getChannelMessages(channelName,	token);
		return response.data;
	}
);

export const createMessage = createAsyncThunk(
	"messages/createMessage",
	async ({ channelName, token, message, user }) => {
		const response = await messageService.createMessage(
			channelName,
			token,
			message,
			user
		);
		return response.data;
	}
);

export const messageUpdate = createAsyncThunk("messages/edit", async({ channelName, token, messageId, newText}) => {
	console.log(channelName, messageId, newText, token)
	const response = await messageService.messageUpdate(channelName, messageId, newText, token)
	console.log(response.data)
	return response.data
})

// DMS THUNKS
export const getConversationMessages = createAsyncThunk("messages/getDmMessages", async ({ conversationId, token }) => {
	console.log(conversationId, token)
	const response = await messageService.getConversationMessages(conversationId, token)
	console.log(response.data)
	return response.data
})


const messageSlice = createSlice({
	name: "messages",
	initialState,
	reducers: {
		newMessage(state, action) {
			const { channelName, message } = action.payload
			console.log("newMessage reducer:", {
				stateChannel: state.channelName,
				channelName,
				message
			});
			if (state.channelName === channelName){
				state.messages.push(message)
			}
		},

		applyEditedMessage(state, action) {
			const { message } = action.payload
			const msg = state.messages.find((m) => m._id === message._id)
			if (msg) {
				msg.message = message.message
				msg.updatedAt = message.updatedAt
			}
		}
	},
	extraReducers: (builder) => {
		builder
			// Get Channel Messages
			.addCase(getChannelMessages.pending, (state, action) => {
				state.loading = true;
			})
			.addCase(getChannelMessages.fulfilled, (state, action) => {
				state.parentType = "channel",
				state.parentId = action.payload.channel.name
				state.channelName = action.payload.channel.name;
				state.messages = action.payload.channel.messages;
				state.loading = false;
			})
			.addCase(getChannelMessages.rejected, (state, action) => {
				state.loading = false;
			})
			// Create message and Add it to channel
			.addCase(createMessage.pending, (state, action) => {
				state.loading = true;
			})
			.addCase(createMessage.fulfilled, (state, action) => {
				// state.messages = action.payload.channel.messages;
				state.parentType = "channel",
				state.parentId = action.payload.channel.name
				state.loading = false;
			})
			.addCase(createMessage.rejected, (state, action) => {
				state.loading = false;
			})
			// Edit message and Add it to channel
			.addCase(messageUpdate.pending, (state, action) => {
				state.loading = true;
			})
			.addCase(messageUpdate.fulfilled, (state, action) => {
				state.loading = false;
				state.parentType = "channel",
				state.parentId = action.payload.channel.name;
				const updated = action.payload.message
				const msg = state.messages.find((m) => m._id === updated._id)
				if (msg) {
					msg.message = updated.message
					msg.updatedAt = updated.updatedAt
				}
			})
			.addCase(messageUpdate.rejected, (state, action) => {
				state.loading = false;
			})
	}
});

export const { newMessage, applyEditedMessage } = messageSlice.actions
export default messageSlice.reducer;
