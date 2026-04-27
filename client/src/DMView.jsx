import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router"
import { addDmMessage, getConversation, banUserInConversation, selectIsCurrentUserBannedInCurrentConversation
 } from "./conversations/conversationSlice";
 import { banUserGlobally } from "./users/userSlice";
import { TbMessageCircleShare } from "react-icons/tb";

function DMView() {
	const dispatch = useDispatch();
	const params = useParams()
	const { byId, activeConversationId, loading, otherUserId } = useSelector(
		(state) => state.conversations
	);
	const currentUserId = useSelector((state) => state.auth.user.id)
	const { user } = useSelector((state) => state.auth)
	const [text, setText] = useState("");
	const conversationId = params.conversationId
	const [banModal, setBanModal] = useState(false);
	const [banReason, setBanReason] = useState("");

useEffect(() => {
	if (!conversationId){
		const token = sessionStorage.getItem("token")
		dispatch(getConversation({ conversationId, token }))
	}
})
	const conversation = activeConversationId ? byId[activeConversationId] : null;

	const targUserId = conversation?.participants?.find(
		(p) => p.id !== currentUserId
	);

	const targetUserId = targUserId.id;
	console.log(targetUserId);


const isBanned = useSelector(selectIsCurrentUserBannedInCurrentConversation);

console.log(isBanned);

const handleConfirmBan = () => {
		const token = sessionStorage.getItem("token")
		console.log(banReason, conversationId, targetUserId)
		dispatch(banUserInConversation({ conversationId, targetUserId, reason: banReason, token }));
		setBanModal(false)
		setBanReason("")
	};

	const closeBanModal = () => {
		setBanModal(false)
		setBanReason("")
	}


	const handleSubmit = (e) => {
const token = sessionStorage.getItem("token")
		e.preventDefault();
		if (!text.trim() || !activeConversationId) return;

		dispatch(addDmMessage({ conversationId: params.conversationId, text, senderId: user.id, token }));
	};

	const handleConfirmGlobalBan = () => {
		const token = sessionStorage.getItem("token")
		console.log(targetUserId, banReason, token)
		dispatch(banUserGlobally({ targetUserId, reason: banReason, token }));
		setBanModal(false)
		setBanModal("")
	}


	console.log(conversation);
	return (
		<div
			className="w-7/8 mb-15 disabled:bg-grey-500/50"
			disabled={isBanned}
			id="message-container"
		>
			<div className="messages">
				{conversation?.messages?.map((msg) => (
					<div>
						{user?.username === msg?.sender.username ? (
							<div
								className="chat chat-end disabled:bg-grey-500/50"
								disabled={isBanned}
							>
								<div className="chat-image avatar">
									<div className="w-10 rounded-full">
										<img
											alt="Tailwind CSS chat bubble component disabled:bg-grey-500/50"
											src={
												new URL(
													`./assets/${msg.sender?.avatar}`,
													import.meta.url
												).href
											}
											disabled={isBanned}
										/>
									</div>
								</div>
								<div className="chat-header ">
									<span className="h-5">{msg.sender.username} </span>
									<br />
								</div>
								<div
									className="chat-bubble"
									onClick={() => openEditModal(message)}
								>
									{msg?.message}
								</div>
								<span>
									Sent at {new Date(msg.createdAt).toLocaleTimeString()}
								</span>
							</div>
						) : (
							<div
								key={msg._id}
								className="chat chat-start disabled:bg-gray-500/50"
								disabled={isBanned}
							>
								<div className="chat-image avatar">
									<div className="w-10 rounded-full">
										<img
											alt="Tailwind CSS chat bubble component"
											src={
												new URL(
													`./assets/${msg.sender?.avatar}`,
													import.meta.url
												).href
											}
										/>
									</div>
								</div>
								<div className="chat-header">{msg.sender.username}</div>
								<div className="chat-bubble">{msg?.message}</div>
								{/* Optional footer text, if you want */}
								<div className="chat-footer opacity-50">
									Sent at {new Date(msg.createdAt).toLocaleTimeString()}
								</div>
								<button
						onClick={() => {(setBanModal(true), setTargUserId());}}
									disabled={isBanned}
									className="rounded-full bg-accent px-2 disabled:cursor-not-allowed"
								>
									{isBanned ? "User Is Blocked" : "Block"}
								</button>
							</div>
						)}
					</div>
				))}
				{isBanned && (
					<div className="mb-2 rounded bg-red-100 text-red-800 px-3 py-2 text-sm top- justify-self-center absolute">
						You are banned from sending messages in this Conversation. You can
						still read previous messages.
					</div>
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
									Block
								</button>
								<label className="">Admin? Globally Ban User?</label>
								<br />
								<button
									className="btn"
									onClick={() => handleConfirmGlobalBan()}
								>
									Global Ban
								</button>
								<button className="btn btn-ghost" onClick={closeBanModal}>
									Cancel
								</button>
							</div>
						</div>
					</dialog>
				)}
			</div>
			<div className="flex w-4/5 bottom-1 absolute">
				<div className="divider-horizontal border-black border"></div>
				<textarea
					type="text"
					value={text}
					onChange={(e) => setText(e.target.value)}
					// onKeyDown={}
					placeholder={`Message`}
					className="bg-slate-900 min-h-15 w-full wrap-break-word overscroll-y-auto overscroll-x-none text-white disabled:bg-gray-500/50"
					disabled={isBanned}
				/>
				<button onClick={handleSubmit}>
					<div className="inline-flex  content-center w-full">
						<span className="absolute right-1 object-contain top-1/2 transform -translate-y-1/2 text-[#999]">
							<TbMessageCircleShare className="text-5xl text-accent" />
						</span>
					</div>
				</button>
			</div>
		</div>
	);
}
export default DMView;
