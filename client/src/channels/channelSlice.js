import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import channelService from "./ChannelService";

const initialState = {
	loading: false,
	channels: [],
	activeChannelName: null,
	unreadByChannel: {},
	lastReadAtByChannel: {}
};

export const getAllChannels = createAsyncThunk(
	"channels/getAllChannels",
	async (token) => {
		const response = await channelService.getAllChannels(token);
		return response.data;
	}
);

export const markChannelRead = createAsyncThunk(
	"/channels/markChannelRead",
	async ({ channelName, userId, token }) => {
		console.log(channelName, userId, token);
		const response = await channelService.markChannelRead(
			channelName,
			userId,
			token
		);
		console.log(response.data.lastReadAt);
		return {
			channelName: response.data.channelName,
			lastReadAt: response.data.lastReadAt
		};
	}
);

export const banUserInChannel = createAsyncThunk(
	"channels/banUserInChannel",
	async ({ channelName, targetUserId, reason, token }) => {
		console.log(channelName, targetUserId, reason, token);
		const response = await channelService.banUserInChannel(
			channelName,
			targetUserId,
			reason,
			token
		);
		console.log(response.data);
		return response.data;
	}
);

const channelSlice = createSlice({
	name: "channels",
	initialState,
	reducers: {
		// User clicked a channel in the sidebar
		setActiveChannel(state, action) {
			const channelName = action.payload;
			state.activeChannelName = channelName;
			// clear its unread count
			state.unreadByChannel[channelName] = 0;
		},
		// new message arrived over socket
		receivedMessage(state, action) {
			const { channelName } = action.payload;
			const isActive = state.activeChannelName === channelName;

			if (!isActive) {
				state.unreadByChannel[channelName] =
					(state.unreadByChannel[channelName] || 0) + 1;
			}
			console.log(state.activeChannelName, state.unreadByChannel);
		},
		setUnreadCounts(state, action) {
			state.unreadByChannel = action.payload.unreadByChannel;
			state.lastReadAtByChannel = action.payload.lastReadAtByChannel;
			console.log(state.unreadByChannel, state.lastReadAtByChannel);
		}
	},
	extraReducers: (builder) => {
		builder
			.addCase(getAllChannels.pending, (state, action) => {
				state.loading = true;
			})
			.addCase(getAllChannels.fulfilled, (state, action) => {
				state.channels = action.payload.channels;
				state.loading = false;
			})
			.addCase(getAllChannels.rejected, (state, action) => {
				state.loading = false;
			})
			.addCase(markChannelRead.pending, (state, action) => {
				state.loading = true;
			})
			.addCase(markChannelRead.fulfilled, (state, action) => {
				const { channelName, lastReadAt } = action.payload;
				console.log(channelName, lastReadAt);
				state.lastReadAtByChannel[channelName] = lastReadAt;
				console.log(state.lastReadAtByChannel);
				console.log("markChannelRead.fulfilled", { channelName, lastReadAt });
			})
			.addCase(markChannelRead.rejected, (state, action) => {
				state.loading = false;
			})
			.addCase(banUserInChannel.pending, (state) => {
				state.status = "loading";
			})
			.addCase(banUserInChannel.fulfilled, (state, action) => {
				const { channelName, targetUserId } = action.payload;
				const channel = state.channels.find((c) => c.name === channelName);
				if (channel) {
					if (!Array.isArray(channel.bannedUsers)) {
						channel.bannedUsers = [];
					}
					if (!channel.bannedUsers.includes(targetUserId)) {
						channel.bannedUsers.push(targetUserId);
					}
				}
			})
			.addCase(banUserInChannel.rejected, (state, action) => {
				state.status = "failed";
				state.error =
					action.payload?.message || "Failed to ban user from channel";
			});
	}
});

export const { setActiveChannel, receivedMessage, setUnreadCounts } =
	channelSlice.actions;
export default channelSlice.reducer;

export const selectIsCurrentUserBannedInCurrentChannel = (state) => {
	const currentUserId = state.auth.user?.id;
	const currentChannelName = state.channels.activeChannelName;
	if (!currentUserId || !currentChannelName) return false;
	// channels array lives under state.channels.channels
	const channel = state.channels.channels.find(
		(c) => c.name === currentChannelName
	);
	if (!channel || !Array.isArray(channel.bannedUsers)) return false;
	// bannedUsers is [{ user: ObjectId, bannedBy, reason, bannedAt }, ...]
	return channel.bannedUsers.some(
		(entry) => String(entry.user) === String(currentUserId)
	);
};