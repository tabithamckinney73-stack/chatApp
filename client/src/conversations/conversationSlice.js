import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import conversationService from "./conversationService.js";

const initialState = {
	byId: {}, // { [conversationId]: Conversation }
	allIds: [], // [conversationId, ...]
	activeConversationId: null, // the DM currently open
	loading: false,
	error: null,
};

export const getOrCreateDm = createAsyncThunk(
	"conversations/getOrCreateDm",
	async ({ otherUserId, currentUserId, token }) => {
		console.log(otherUserId, currentUserId, token);
		const response = await conversationService.getOrCreateDm(
			otherUserId,
			currentUserId,
			token
		);
		console.log(response.data);
		return response.data;
	}
);

export const addDmMessage = createAsyncThunk(
	"conversations/addDmMessage",
	async ({ conversationId, text, senderId, token }) => {
		console.log(conversationId, text, senderId, token);
		const response = await conversationService.addDmMessage(
			conversationId,
			text,
			senderId,
			token
		);
		console.log(response.data);
		return response.data;
	}
);

export const getConversation = createAsyncThunk(
	"conversations/getConversation",
	async ({ conversationId, token }) => {
		console.log(conversationId, token);
		const response = await conversationService.getConversation(
			conversationId,
			token
		);
		console.log(response.data);
		return response.data;
	}
);

export const banUserInConversation = createAsyncThunk(
	"conversations/banUserInConversation",
	async ({ conversationId, targetUserId, reason, token }) => {
		console.log(conversationId, targetUserId, reason, token);
		const response = await conversationService.banUserInConversation(
			conversationId,
			targetUserId,
			reason,
			token
		);
		console.log(response.data);
		return response.data;
	}
);

const conversationSlice = createSlice({
	name: "conversations",
	initialState,
	reducers: {
		upsertConversation(state, action) {
			const conv = action.payload;
			if (!state.byId[conv.id]) {
				state.allIds.push(conv.id);
			}
			state.byId[conv.id] = conv;
		},
		setActiveConversation(state, action) {
			state.activeConversationId = action.payload;
		},
		messageReceived(state, action) {
			const { conversationId, message } = action.payload;
			const conv = state.byId[conversationId];
			if (!conv) return;
			// avoid duplicates if the sender also gets the socket event
			const exists = conv.messages.some((m) => m._id === message._id);
			if (!exists) {
				conv.messages.push(message);
			}
		}
	},
	extraReducers: (builder) => {
		builder
			.addCase(getOrCreateDm.pending, (state, action) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(getOrCreateDm.fulfilled, (state, action) => {
				state.loading = false;
				const conv = action.payload.conversation;

				if (!state.byId[conv.id]) {
					state.allIds.push(conv.id);
				}
				state.byId[conv.id] = conv;
				state.activeConversationId = conv.id;
				console.log(state.activeConversationId);
			})
			.addCase(getOrCreateDm.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload || { message: "Failed to open DM" };
			})
			.addCase(addDmMessage.pending, (state, action) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(addDmMessage.fulfilled, (state, action) => {
				state.loading = false;
				// const { conversation, message } = action.payload
				// const id = conversation.id

				// if (!state.byId[id]) {
				// 	state.byId[conv.id] = conversation;
				// 	state.allIds.push(id);
				// } else {
				// 	state.byId[id].messages.push(message);
				// }

				// state.activeConversationId = id;
			})
			.addCase(addDmMessage.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload || { message: "Failed to open DM" };
			})
			.addCase(getConversation.pending, (state, action) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(getConversation.fulfilled, (state, action) => {
				state.loading = false;
				const conv = action.payload.conversation;
				const id = conv.id;

				if (!state.byId[id]) {
					state.allIds.push(id);
				}
				state.byId[id] = conv;

				state.activeConversationId = id;
				state.otherUserId = action.payload.otherUserId
			})
			.addCase(getConversation.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload || {
					message: "Failed to fetch conversation "
				};
			})
			.addCase(banUserInConversation.pending, (state, action) => {
				state.loading = true;
			})
			.addCase(banUserInConversation.fulfilled, (state, action) => {
				state.loading = false;
				const { conversationId, targetUserId } = action.payload;
				const conv = state.byId[conversationId];
				if (conv) {
					if (!conv.bannedUsers) conv.bannedUsers = [];
					if (!conv.pannedUsers.includes(targetUserId)) {
						conv.bannedUsers.push(targetUserId);
					}
				}
			})
			.addCase(banUserInConversation.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload || {
					message: "Failed to ban user from conversation"
				};
			});
	}
});

export const { upsertConversation, setActiveConversation, messageReceived } =
	conversationSlice.actions;
export default conversationSlice.reducer;

export const selectIsCurrentUserBannedInCurrentConversation = (state) => {
	const currentUserId = state.auth.user?.id;
 const currentConversationId = state.conversations.activeConversationId;
 if (!currentUserId || !currentConversationId) return false;
 // conversation lives under state.conversations.byId
 const conv = state.conversations.byId[currentConversationId];
 if (!conv || !Array.isArray(conv.bannedUsers)) return false;
 // bannedUsers is [{ user: ObjectId, bannedBy, ... }]
 return conv.bannedUsers.some(
		(entry) => String(entry.user) === String(currentUserId)
 );
};