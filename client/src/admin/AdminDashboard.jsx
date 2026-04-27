import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getOrCreateDm } from "../conversations/conversationSlice";
import { TbMessageCircleShare } from "react-icons/tb";
import { useNavigate } from "react-router";
import { getAllChannels } from "../channels/channelSlice.js"
import { getAllUsers } from "../users/userSlice.js"

const Dashboard = () => {
	const dispatch = useDispatch();
	const navigate = useNavigate()
	const currentUserId = useSelector((state) => state.auth.user.id);
	const { users } = useSelector((state) => state.users);
	const { byId, activeConversationId, loading } = useSelector(
		(state) => state.conversations
	);
	const { user } = useSelector((state) => state.auth)
	const [text, setText] = useState("");

	useEffect(() => {
		const token = sessionStorage.getItem("token")
		dispatch(getAllChannels(token))
		dispatch(getAllUsers(token))
	}, [])
	

	const conversation = activeConversationId ? byId[activeConversationId] : null;

	console.log(activeConversationId);

	const token = sessionStorage.getItem("token");
console.log(users)

	const handleOpenDm = (user) => {
		const token = sessionStorage.getItem("token");
		// This is your otherUserId
		const otherUserId = user.id;
		console.log(otherUserId, currentUserId, token);
		dispatch(getOrCreateDm({ otherUserId, currentUserId, token })).unwrap()
		.then((data) => {
			const convId = data.conversation.id
			console.log(convId)
			navigate(`/admin/dashboard/${convId}`)
		});
	};
	const isBanned = user.status === "banned"
	if (loading && !conversation) {
		return <div>Loading conversation...</div>;
	}
	if (!conversation) {
		return (
			<div>
				<div className={`mt-20 ${isBanned ? "bg-slate-500/65" : ""}`}>
					{isBanned && (
						<div>
							Your account has been banned the reason you have been banned is{" "}
							{user.bannedReason}. You are hearby denied to include any other
							contributions to this site, you have the ability to still see any
							previous messages but you will no longer be allowed to responed to
							anyone or join new chats/channels. You have been banned at{" "}
							{new Date(user.bannedAt).toLocaleTimeString()}
						</div>
					)}
				</div>
				<h1 className="text-6xl comforter">The Underground Collective</h1>
				<ul className={`${isBanned ? "bg-slate-500/65" : ""}`}>
					{users
						.filter((user) => user.id !== currentUserId)
						.map((user) => (
							<li
								className={`flex gap-5 mb-4 disabled:bg-gray-300 ${isBanned ? "line-through" : ""}`}
							>
								<img
									src={
										new URL(`../assets/${user?.avatar}`, import.meta.url).href
									}
									className="size-10 rounded-full"
								/>
								<button
									key={user.id}
									onClick={() => handleOpenDm(user)}
									className={`${isBanned ? "line-through" : ""}`}
									disabled={isBanned}
								>
									{user.username}
								</button>
							</li>
						))}
				</ul>
			</div>
		);
	}
};

export default Dashboard;
