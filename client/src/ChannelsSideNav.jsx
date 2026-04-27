import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { getAllChannels, setActiveChannel } from "./channels/channelSlice";
import { MdOutlineScreenSearchDesktop } from "react-icons/md";
import { GrAnnounce} from "react-icons/gr";
import { SiBuymeacoffee } from "react-icons/si";
import { GiCalculator } from "react-icons/gi"
import { MdError } from "react-icons/md";

const ChannelsSideNav = () => {
	// const location = useLocation();
	const navigate = useNavigate();
	// sessionStorage.setItem("location", location.pathname);
	const dispatch = useDispatch();
	const { channels, unreadByChannel, activeChannelName } = useSelector((state) => state.channels);

	

	useEffect(() => {
		const token = sessionStorage.getItem("token");
		if (token) {
			dispatch(getAllChannels(token));
		}
	}, []);


	const getDynamicIcon = (channel) => {
		switch (channel.name) {
			case "welcome":
				return <SiBuymeacoffee className="size-6 my-2" />;
			case "news":
				return <GrAnnounce className="size-6 my-2" />;
			case "math":
				return <GiCalculator className="size-7 my-2" />;
			default: return <MdError className="size-6 my-2" />;
		}
	}; 

	// console.log(msgChannels[channelIndex].badgeCount)

const handleClick = (channelName) => {
	dispatch(setActiveChannel(channelName))
}

	return (
		<div className="drawer-side is-drawer-close:overflow-visable sticky ">
			<label
				htmlFor="my-drawer-4"
				aria-label="close sidebar"
				className="drawer-overlay"
			></label>
			<div className="flex min-h-full flex-col items-start bg-base-200 is-drawer-close:w-14 is-drawer-open:w-64">
				{/* Sidebar content here */}
				<ul className="menu w-full grow min-h-screen">
					{/* List item */}
					<li>
						<button
							className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
							data-tip="Browse Channels"
						>
							{/* Home icon */}
							<MdOutlineScreenSearchDesktop className="size-5" />
							<span className="is-drawer-close:hidden">Browse Channels</span>
						</button>
					</li>
					<div className="divider-horizontal border is-drawer-close:w-12 is-drawer-open:w-64"></div>
					{/* List item */}
					{channels.length > 0 && (
						<>
							{channels.map((channel) => {
								const channelName = channel.name;
								const unreadCount = unreadByChannel[channelName] || 0;
								const isActive = activeChannelName === channelName;
								console.log(unreadCount);
								return (
									<Link key={channelName} to={`admin/messages/${channelName}`}>
										<li onClick={() => handleClick(channelName)}>
											<button
												className="is-drawer-close:tooltip is-drawer-close:tooltip-right w-12"
												data-tip={channelName.toUpperCase()}
											>
												{/* your icon */}
												{getDynamicIcon(channel)}
												<div className="is-drawer-open:indicator">
													<span className="is-drawer-close:hidden flex gap-4 font-extrabold text-3xl tracking-wide font-[miriam-mono-clm]">
														{channelName.toUpperCase()}
													</span>

													<span className=" indicator-item badge badge-secondary w-4 h-4 top-1">
														{unreadCount}
													</span>
												</div>
											</button>
										</li>
									</Link>
								);
							})}
						</>
					)}
					<div className="divider-horizontal border is-drawer-close:w-12 is-drawer-open:w-64"></div>
				</ul>
			</div>
		</div>
	);
};

export default ChannelsSideNav;
