import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { getAllUsers } from "./users/userSlice";

const Users = () => {
	const dispatch = useDispatch();
	const params = useParams()
	const navigate = useNavigate();
	const { isLoggedIn } = useSelector((state) => state.auth);
	const { users } = useSelector((state) => state.users);
	const currentUserId = useSelector((state) => state.auth.user.id)


console.log(users)
	useEffect(() => {
		// TODO: dispatch getusers
		const token = sessionStorage.getItem("token");
		if (token) {
			dispatch(getAllUsers({ token }));
		}
	}, []);

	return (
		<div id="rNav" className="min-h-screen">
			<li className="p-4 pb-2 text-xs opacity-60 tracking-wide">
				Online Users
			</li>
			<ul className="list bg-base-100 rounded-box shadow-md">
				{isLoggedIn && (
					<>
						{users.filter((user) => user.id !== currentUserId)
							?.map((user) => (
								<li className="list-row">
									{user.avatar ? (
										<div
											className={`avatar ${user.tokens.length > 0 && "avatar-online"}`}
										>
											<div className="w-10 ">
												<img
													alt="Tailwind CSS chat bubble component"
													src={
														new URL(`./assets/${user?.avatar}`, import.meta.url)
															.href
													}
													className="mask mask-hexagon"
												/>
											</div>
										</div>
									) : (
										<div>
											<img
												className="size-10 rounded-box"
												// src={new URL()}
											/>
										</div>
									)}

									<div>
										<div className="hidden">
											{user.firstName} {user.lastName}
										</div>
										<div className="text-xs uppercase font-semibold opacity-60 hidden md:block">
											{user.username}
										</div>
									</div>
								</li>
							))}
					</>
				)}
			</ul>
		</div>
	);
};

export default Users;
