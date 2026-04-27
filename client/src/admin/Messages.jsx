import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import {
	getChannelMessages,
	createMessage,
	messageUpdate
} from "../messages/messageSlice";
import { TbMessageCircleShare } from "react-icons/tb";
import {
	setActiveChannel,
	markChannelRead,
	setUnreadCounts,
	banUserInChannel,
	selectIsCurrentUserBannedInCurrentChannel
} from "../channels/channelSlice";
import { banUserGlobally } from "../users/userSlice";

const Messages = () => {
	const params = useParams();
	const dispatch = useDispatch();
	const [messageText, setMessageText] = useState("");
	const { channel, messages, loading } = useSelector((state) => state.messages);
	const { user } = useSelector((state) => state.auth);
	const { users } = useSelector((state) => state.users);
	// const { unreadByChannel } = useSelector((state) => state.channels)
	const activeChannelName = useSelector(
		(state) => state.channels.activeChannelName
	);
	const lastReadAtMap = useSelector(
		(state) => state.channels.lastReadAtByChannel
	);
	const [modal, setModal] = useState(false);
	const [editingId, setEditingId] = useState("");
	const [editText, setEditText] = useState("");
	const [banModal, setBanModal] = useState(false);
	const [banReason, setBanReason] = useState("");
	const [targUserId, setTargUserId] = useState("")

	const lastReadAtRaw = lastReadAtMap[activeChannelName];

	const lastReadAtDate = lastReadAtRaw ? new Date(lastReadAtRaw) : null;

	const isBanned = useSelector(selectIsCurrentUserBannedInCurrentChannel)

	console.log(isBanned)

	console.log(
		"lastReadAtRaw: ",
		lastReadAtRaw,
		"lastReadAtDate: ",
		lastReadAtDate
	);

	const lastReadOutgoing = (() => {
		if (!lastReadAtDate) return null;
		const readOutgoing = messages.filter((m) => {
			const msgTime = m.createdAt ? new Date(m.createdAt) : null;
			return (
				m.user.username === user.username &&
				msgTime &&
				msgTime <= lastReadAtDate
			);
		});
		if (readOutgoing.length === 0) return null;
		return readOutgoing[readOutgoing.length - 1];
	})();

	useEffect(() => {
		const getMessages = async () => {
			const token = sessionStorage.getItem("token");
			if (token) {
				if (!params.channel) return;
				dispatch(setActiveChannel(params.channel));
				dispatch(getChannelMessages({ channelName: params.channel, token }));
				dispatch(
					markChannelRead({
						channelName: params.channel,
						userId: user.id,
						token
					})
				);
			}
		};
		getMessages();
	}, [params.channel]);

	useEffect(() => {}, [channel]);

	const handleMessage = (e) => {
		const token = sessionStorage.getItem("token");
		if (e.key === "Enter" && messageText.length > 0) {
			dispatch(
				createMessage({
					channelName: params.channel,
					message: messageText,
					user: { id: user.id, username: user.username, avatar: user.avatar },
					token
				})
			);
			setMessageText("");
		}
	};

	const handleButtonMessage = () => {
		const token = sessionStorage.getItem("token");
		dispatch(
			createMessage({
				channelName: params.channel,
				message: messageText,
				user: { username: user.username, avatar: user.avatar },
				token
			})
		);
		setMessageText("");
	};

	const openEditModal = (message) => {
		// Only allow editing your own messages
		// if (message.user.username !== user?.username) return
		console.log("clicked edit-message:", message);
		setModal(true);
		setEditingId(message._id);
		setEditText(message.message);
		console.log(message._id);
	};

	const closeEditModal = () => {
		setModal(false);
		setEditingId(null);
		setEditText("");
	};

	const saveEdit = async () => {
		const token = sessionStorage.getItem("token");
		console.log(params.channel, editingId, editText, token, messages[0]._id);
		dispatch(
			messageUpdate({
				channelName: params.channel,
				messageId: editingId,
				newText: editText,
				token
			})
		);
		setModal(false);
	};

	console.log(messages);

	const handleConfirmBan = () => {
		const token = sessionStorage.getItem("token")
		const targetUserId = targUserId
		console.log(banReason)
		dispatch(banUserInChannel({ channelName: params.channel, targetUserId, reason: banReason, token }));
		setBanModal(false)
		setBanReason("")
	};

	const closeBanModal = () => {
		setBanModal(false)
		setBanReason("")
	}


	const handleConfirmGlobalBan = () => {
		const token = sessionStorage.getItem("token")
		const targetUserId = targUserId
		console.log(targetUserId)
		console.log(targetUserId, banReason, token)
		dispatch(banUserGlobally({ targetUserId, reason: banReason, token }));
		setBanModal(false)
		setBanReason("")
	}

	console.log(targUserId)

	return (
		<div
			className={`w-7/8 mb-15 min-h-screen ${isBanned ? "disabled disabled:bg-slate-900/50" : ""}`}
			id="message-container"
		>
			<h1 className="text-center text-2xl font-[impact] leading-3 tracking-wide">
				{params.channel.toUpperCase()}
			</h1>
			{messages.length > 0 ? (
				<>
					{messages.map((message) => {
						const isMine = message.user.username === user.username;
						const isLastReadOutgoing = lastReadOutgoing === message; // same object
						// 1. Turn the ISO string into a Date
						const created = new Date(message?.createdAt || message?.timestamp);
						// 2. Format it how you want
						const formatted = created.toLocaleString("en-US", {
							year: "numeric",
							month: "short",
							day: "2-digit",
							hour: "2-digit",
							minute: "2-digit"
						});

						const updated = new Date(message?.updatedAt || message?.timestamp);

						const formattedUpdate = updated.toLocaleString("en-US", {
							year: "numeric",
							month: "short",
							day: "2-digit",
							hour: "2-digit",
							minute: "2-digit"
						});

						return (
							<div className="overflow-y-auto">
								{user.username === message.user.username ? (
									<div className={`chat chat-end `}>
										<div className="chat-image avatar">
											<div className="w-10 rounded-full">
												<img
													alt="Tailwind CSS chat bubble component"
													src={
														new URL(
															`../assets/${message?.user?.avatar}`,
															import.meta.url
														).href
													}
												/>
											</div>
										</div>
										<div className="chat-header ">
											<span className="h-5">{message.user.username} </span>
											<br />
										</div>
										<div
											className="chat-bubble"
											onClick={() => openEditModal(message._id)}
											disabled={isBanned}
										>
											{message.message}
										</div>
										{isMine && isLastReadOutgoing && lastReadAtDate && (
											<div className="chat-footer opacity-50">
												Seen at {lastReadAtDate?.toLocaleTimeString()}
											</div>
										)}
									</div>
								) : (
									<div key={message._id} className="chat chat-start">
										<div className="chat-image avatar">
											<div className="w-15 rounded-full">
												<img
													alt="Tailwind CSS chat bubble component"
													src={
														new URL(
															`../assets/${message.user.avatar}`,
															import.meta.url
														).href
													}
												/>
											</div>
										</div>
										<div className="chat-header">{message.user.username}</div>
										<div className="chat-bubble">{message.message}</div>
										{/* Optional footer text, if you want */}
										<div className="chat-footer opacity-50">
											Sent at {formatted}
										</div>
										<button
											onClick={() => {
												(setBanModal(true), setTargUserId(message.user.id));
											}}
											className="rounded-full bg-accent px-2"
											disabled={isBanned}
										>
											{isBanned ? "User Is Blocked" : "Block"}
										</button>
									</div>
								)}
							</div>
						);
					})}
				</>
			) : (
				<div>There are no messages in this channel </div>
			)}
			{isBanned && (
				<div className="mb-2 rounded bg-red-100 text-red-800 px-3 py-2 text-sm top-25 justify-self-center absolute">
					You are banned from sending messages in this Conversation. You can
					still read previous messages.
				</div>
			)}

			{modal && !isBanned && (
				<dialog open className="modal">
					<div className="modal-box">
						<h3 className="font-bold text-lg">Edit message</h3>
						<textarea
							className="textarea w-full mt-4"
							value={editText}
							onChange={(e) => setEditText(e.target.value)}
						/>
						<div className="modal-action">
							<button className="btn" onClick={saveEdit}>
								Save
							</button>
							<button className="btn btn-ghost" onClick={closeEditModal}>
								Cancel
							</button>
						</div>
					</div>
				</dialog>
			)}
			{banModal && !isBanned && (
				<dialog open className="modal">
					<div className="modal-box">
						<h3 className="font-bold text-lg">Reason For Banning User</h3>
						<textarea
							className="textarea w-full mt-4"
							value={banReason}
							onChange={(e) => setBanReason(e.target.value)}
						/>
						<div className="modal-action">
							<button className="btn" onClick={() => handleConfirmBan()}>
								Ban
							</button>
							<label className="">Admin? Globally Ban User?</label>
							<br />
							<button className="btn" onClick={() => handleConfirmGlobalBan()}>
								Global Ban
							</button>
							<button className="btn btn-ghost" onClick={closeBanModal}>
								Cancel
							</button>
						</div>
					</div>
				</dialog>
			)}
			<div className="flex w-4/5 bottom-1 absolute">
				<div className="divider-horizontal border-black border"></div>
				<textarea
					type="text"
					value={messageText}
					onChange={(e) => setMessageText(e.target.value)}
					onKeyDown={handleMessage}
					placeholder={`Message #${params.channel}`}
					className="bg-slate-900 min-h-15 w-full wrap-break-word overscroll-y-auto overscroll-x-none text-white disabled:bg-gray-600/65"
					disabled={isBanned}
				/>
				<button onClick={handleButtonMessage} disabled={isBanned} className="disabled:cursor-not-allowed">
					<div className="inline-flex  content-center w-full">
						<span className="absolute right-1 object-contain top-1/2 transform -translate-y-1/2 text-[#999]">
							<TbMessageCircleShare className="text-5xl text-accent" />
						</span>
					</div>
				</button>
			</div>
		</div>
	);
};

export default Messages;
