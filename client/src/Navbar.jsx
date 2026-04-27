import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { NavLink } from "react-router";
import ThemeSwitcher from "./ThemeSwitcher";
import { logout } from "./auth/authSlice"; // Import your new component
import { FaDumpsterFire } from "react-icons/fa6";

const Navbar = () => {
	const { isLoggedIn, user } = useSelector((state) => state.auth);
	const dispatch = useDispatch();

	const handleLogout = async () => {
		const token = sessionStorage.getItem("token");
		dispatch(logout( token ));
	};

	const isBanned = user.status === "banned"

	useEffect(() => {
		isBanned
	}, [])
	
	console.log(user)
	return (
		<>
			{isBanned && (
				<div className="mb-2 rounded bg-red-100 text-red-800 px-3 py-2 text-sm top-25 justify-self-center absolute">
					You are banned from any further use of this application. On your profile page it will explain why you are banned.
				</div>
			)}
			<nav className="navbar w-full bg-base-300">
				<label
					htmlFor="my-drawer-4"
					aria-label="open sidebar"
					className="btn btn-square btn-ghost"
				>
					{/* Sidebar toggle icon */}
					<svg
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 24 24"
						strokeLinejoin="round"
						strokeLinecap="round"
						strokeWidth="2"
						fill="none"
						stroke="currentColor"
						className="my-1.5 inline-block size-4"
					>
						<path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"></path>
						<path d="M9 4v16"></path>
						<path d="M14 10l2 2l-2 2"></path>
					</svg>
				</label>
				<div className="px-4 flex">
					<div className="flex flex-auto">
						<FaDumpsterFire className="size-10 mr-4 " />
					</div>
					{/* <NavLink to="/"> */}
					<div className="flex flex-auto text-2xl transform translate-y-0.5">
						<div className="tooltip tooltip-bottom">
							<div className="tooltip-bottom tooltip-content">
								<div className="animate-bounce tooltip-bottom text-accent -rotate-10 text-2xl font-black">
									HOME
								</div>
							</div>
							{/* courier, davidC, frankRCLMBO,frankRCLMMO, gabriola, mv-boli, miriamMBO, nachlieli, reemKufi, segoePrint, TimesNR Make sure to adjust mt of theme button*/}
							<NavLink
								to="/"
								className="splash tracking-wide text-3xl font-semibold"
							>
								CTL+ALT+CAFFINE
							</NavLink>
						</div>
					</div>
					{/* </NavLink> */}
				</div>
				<ThemeSwitcher />
				{!isLoggedIn ? (
					<div className="navbar-end sm:ml-2 md:ml-5 lg:ml-140">
						<NavLink to="/login">
							<button className="btn btn-ghost ">Log In</button>
						</NavLink>
					</div>
				) : (
					<div className="navbar-end md:ml-50 lg:ml-150 dropdown dropdown-bottom">
						<div
							tabIndex={0}
							role="button"
							className="btn btn-ghost mask mask-hexagon "
						>
							<div className="w-10 ">
								<img
									alt="Tailwind CSS Navbar component"
									src={new URL(`./assets/${user.avatar}`, import.meta.url).href}
									className=""
								/>
							</div>
						</div>
						<ul
							tabIndex="-1"
							className="menu menu-sm dropdown-content bg-base-100 rounded-box z- mt-3 w-52 p-2 shadow"
						>
							<li>
								<NavLink to="/admin/dashboard" className="justify-between">
									{user.firstName}'s Profile
									<span className="badge">New</span>
								</NavLink>
							</li>
							<li>
								<a>Settings</a>
							</li>
							<li onClick={handleLogout}>
								<a>Logout</a>
							</li>
						</ul>
					</div>
				)}
			</nav>
			{/* <div className="navbar bg-base-100 shadow-sm">
				<div className="flex-1">
					<NavLink to="/" className="btn btn-ghost text-xl">
						CTL+ALT+CAFFINE
					</NavLink>
				</div>
				<ThemeSwitcher />
				{!isLoggedIn ? (
					<NavLink to="/login">
						<button className="btn btn-ghost">Log In</button>
					</NavLink>
				) : (
					<div className="dropdown dropdown-end">
						<div
							tabIndex={0}
							role="button"
							className="btn btn-ghost btn-circle avatar"
						>
							<div className="w-10 rounded-full">
								<img
									alt="Tailwind CSS Navbar component"
									src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
								/>
							</div>
						</div>
						<ul
							tabIndex="-1"
							className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
						>
							<li>
								<NavLink to="/admin/dashboard" className="justify-between">
									Profile
									<span className="badge">New</span>
								</NavLink>
							</li>
							<li>
								<a>Settings</a>
							</li>
							<li onClick={handleLogout}>
								<a>Logout</a>
							</li>
						</ul>
					</div>
				)}
			</div> */}
		</>
	);
};

export default Navbar;
