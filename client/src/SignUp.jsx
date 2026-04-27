import { useState } from "react";
import { Link, useNavigate } from "react-router"
import { useSelector, useDispatch } from "react-redux"
import axios from "axios";
import { createUser } from "./users/userSlice"
import styled from "styled-components";
import { SiN26 } from "react-icons/si";

const Form = () => {
	const navigate = useNavigate()
  const [signUpForm, setSignUpForm] = useState({
		firstName: "",
		lastName: "",
		email: "",
		password: "",
		securityQuestion:
			"Name a favorite book, movie, song, or album and why it holds special meaning for you.",
		securityQuestionAnswer: ""
	});
  const dispatch = useDispatch()

  const handleCreateUser = async (e, signUpForm) => {
    e.preventDefault()
    console.log("handleCreateUser", signUpForm)
    const response = await axios.post(`${import.meta.env.VITE_API_SERVER_URL}/users/`,
      signUpForm
    )
    console.log(response.data)
		navigate("/login")
  }

  const avatars = [
    { label: "avatar", avatar: "./assets/avatar(1).jpg" },
    { label: "avatar", avatar: "./assets/avatar(2).jpg" },
    { label: "avatar", avatar: "./assets/avatar(3).jpg" },
    { label: "avatar", avatar: "./assets/avatar(4).jpg" },
    { label: "avatar", avatar: "./assets/avatar(5).jpg" },
    { label: "avatar", avatar: "./assets/avatar(6).jpg" },
    { label: "avatar", avatar: "./assets/avatar(7).jpg" },
    { label: "avatar", avatar: "./assets/avatar(8).jpg" },
    { label: "avatar", avatar: "./assets/avatar(9).jpg" },
    { label: "avatar", avatar: "./assets/avatar(10).jpg" }
  ]

	return (
		<div className="justify-self-center mt-5">
			<StyledWrapper>
				<form className="form bg-accent-content flex justify-around">
					<p className="title text-accent">Register </p>
					<p className="message text-accent">
						Signup now and get full access to our app.{" "}
					</p>
					<select
						className=" rounded-2xl min-h-10"
						value={signUpForm.avatar}
						onChange={(e) =>
							setSignUpForm({ ...signUpForm, avatar: e.target.value })
						}
					>
						{avatars.map((avatar) => (
							<option>
								<div >
									<img
										src={avatar.avatar}
										alt="Avatar Thumbnail"
										style={{
											width: "30px",
											height: "30px",
											marginRight: "5px"
										}}
									/>
									{avatar.label}
								</div>
							</option>
						))}
					</select>
					<div className="flex">
						<label>
							<input
								type="text"
								placeholder="Firstname"
								className="input"
								value={signUpForm.firstName}
								onChange={(e) =>
									setSignUpForm({ ...signUpForm, firstName: e.target.value })
								}
							/>
						</label>
						<label>
							<input
								type="text"
								placeholder="Lastname"
								className="input"
								value={signUpForm.lastName}
								onChange={(e) =>
									setSignUpForm({ ...signUpForm, lastName: e.target.value })
								}
							/>
						</label>
					</div>
					<label>
						<input
							type="email"
							placeholder="Email"
							className="input"
							value={signUpForm.email}
							onChange={(e) =>
								setSignUpForm({ ...signUpForm, email: e.target.value })
							}
						/>
					</label>
					<label>
						<input
							type="text"
							placeholder="Username"
							className="input"
							value={signUpForm.username}
							onChange={(e) =>
								setSignUpForm({ ...signUpForm, username: e.target.value })
							}
						/>
					</label>
					<label>
						<input
							type="text"
							placeholder="Password"
							className="input"
							value={signUpForm.password}
							onChange={(e) =>
								setSignUpForm({ ...signUpForm, password: e.target.value })
							}
						/>
					</label>
					<label>
						<div className="text-center text-accent">Security Question</div>
						<div className="divider-horizontal border border-accent"></div>
						<h1 className="text-center text-accent">
							Name a favorite book, movie, song, or album and why it holds
							special meaning for you.
						</h1>
					</label>
					<label>
						<input
							type="text"
							placeholder="Security Question Answer"
							className="input"
							value={signUpForm.securityQuestionAnswer}
							onChange={(e) =>
								setSignUpForm({
									...signUpForm,
									securityQuestionAnswer: e.target.value
								})
							}
						/>
					</label>
					<button
						className="submit bg-accent text-accent-content mt-4"
						onClick={(e) => handleCreateUser(e, signUpForm)}
					>
						Submit
					</button>
					<p className="signin text-accent">
						Already have an acount ? <Link to="/login">Login</Link>
					</p>
				</form>
			</StyledWrapper>
		</div>
	);
};

const StyledWrapper = styled.div`
	.form {
		display: flex;
		flex-direction: column;
		gap: 15px;
		max-width: 350px;
		padding: 20px;
		border-radius: 20px;
		position: relative;
	}

	.title {
		font-size: 28px;
		font-weight: 600;
		letter-spacing: -1px;
		position: relative;
		display: flex;
		align-items: center;
		padding-left: 30px;
	}

	.title::before,
	.title::after {
		position: absolute;
		content: "";
		height: 16px;
		width: 16px;
		border-radius: 50%;
		left: 0px;
		background-color: royalblue;
	}

	.title::before {
		width: 18px;
		height: 18px;
		background-color: royalblue;
	}

	.title::after {
		width: 18px;
		height: 18px;
		animation: pulse 1s linear infinite;
	}

	.message,
	.signin {
		font-size: 14px;
	}

	.signin {
		text-align: center;
	}

	.signin a {
		color: accent-content;
	}

	.signin a:hover {
		text-decoration: underline accent;
	}

	.flex {
		display: flex;
		width: 100%;
		gap: 6px;
	}

	.submit {
		border: none;
		outline: none;
		padding: 10px;
		border-radius: 10px;
		font-size: 16px;
		transform: 0.3s ease;
	}

	@keyframes pulse {
		from {
			transform: scale(0.9);
			opacity: 1;
		}

		to {
			transform: scale(1.8);
			opacity: 0;
		}
	}
`;

export default Form;
