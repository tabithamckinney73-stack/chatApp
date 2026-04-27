import { useEffect } from "react";
import { useSelector } from "react-redux";
import { Routes, Route, useLocation } from "react-router";
import { socket } from "./socket.js"
import { useDispatch } from "react-redux";
import { me } from "./auth/authSlice"; 
import { newMessage } from "./messages/messageSlice.js";
import { userLogin } from "./users/userSlice.js";
import { applyEditedMessage } from "./messages/messageSlice.js";
import PrivateRoute from "./PrivateRoute";
import PublicDashboard from "./PublicDashboard";
import AdminDashboard from "./admin/AdminDashboard";
import Login from "./Login";
import ForgotPassword from "./ForgotPassword";
import NotFound from "./NotFound";
import Navbar from "./Navbar";
import ChannelsSideNav from "./ChannelsSideNav";
import Users from "./Users";
import Messages from "./admin/Messages";
import SignUp from "./SignUp"
import Footer from "./Footer.jsx";
import DMView from "./DMView.jsx";
import "./App.css";
import { receivedMessage } from "./channels/channelSlice.js";
import { messageReceived } from "./conversations/conversationSlice.js";


function App() {
	const dispatch = useDispatch();
	const { user } = useSelector((state) => state.auth)
	useEffect(() => {
		// Check localStorage for token
		const token = sessionStorage.getItem("token");
		if (token) {
			const checkToken = async () => {
				dispatch(me(token));
			};
			checkToken();
		}
		const onNewMessage = (data) => {
			console.log("socket new-message payload:", data);
			const { channelName, message } = data
			console.log(data)
			dispatch(newMessage({ channelName, message}))
			dispatch(receivedMessage({ channelName }))
		}
		const onUserLogin = (users) => {
			dispatch(userLogin(users))
		}
		const onEditMessage = (data) => {
			const { channelName, message } = data
			// Only apply if this is the currently open channel
			const currentChannel = StorageEvent.getState().messages.channelName
			if( currentChannel === channelName ) {
				dispatch(applyEditedMessage({ message }))
			}
		}
		const handleNewMessage = (data) => {
			const { conversationId, message} = data
			    if (
						message.sender === user.id ||
						message.sender?._id === user.id
					) {
						return;
					}
			dispatch(messageReceived({ conversationId, message}))
		}
		socket.on("connect", () => console.log("onConnect"))
		socket.on("new-message", onNewMessage);
		socket.on("user-login", onUserLogin)
		socket.on("edit-message", onEditMessage)
		socket.on("message:new", handleNewMessage)

		return () => {
			socket.off("connect", () => console.log("unConnect"))
		socket.off("new-message", () => console.log("new-messageOff"));
		socket.off("user-login", () => console.log("user-login"))
		socket.off("edit-message", () => console.log("edit-message"))
		socket.off("message:new", () => console.log("message:new"))

		}
	}, [socket, dispatch]);

useEffect(() => {

}, [])


	return (
		<>
			<div className="drawer md:drawer-open z-0">
				<input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
				<div className="drawer-content">
					<Navbar />
					<div className="flex p-4">
						<div className="w-7/8 flex-auto">
							<Routes>
								<Route path="/login" element={<Login />} />
								<Route path="/signup" element={<SignUp />} />
								<Route path="/" element={<PublicDashboard />} />
								<Route path="/forgotpassword" element={<ForgotPassword />} />
								<Route element={<PrivateRoute />}>
									<Route path="/admin/dashboard" element={<AdminDashboard />} />
									<Route
										path="/admin/messages/:channel"
										element={<Messages />}
									/>
									<Route
										path="/admin/dashboard/:conversationId"
										element={<DMView />}
									/>
								</Route>
								<Route path="*" element={<NotFound />} />
							</Routes>
						</div>
						<div className="w-1/8 flex-none">
							<Users />
						</div>
					</div>
				</div>
				<ChannelsSideNav className="relative" />
			</div>
			<Footer className="z-0" />
		</>
	);
}

export default App;
