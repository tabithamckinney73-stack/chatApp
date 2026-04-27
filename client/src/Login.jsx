import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { login } from "./auth/authSlice";
import { Link } from "react-router";

const Login = () => {
	const { formError } = useSelector((state) => state.auth)
	const [loginForm, setLoginForm] = useState({
		email: "",
		password: "",
		formStatus: false
	});
console.log(formError)
	const navigate = useNavigate();

	const dispatch = useDispatch();

	const { loading, isLoggedIn, user } = useSelector((state) => state.auth);

	const handleLogin = (e, field) => {
		e.preventDefault();
			setLoginForm((l) => {
				const status =
					field === "email"
						? e.target.value.length > 3 && l.password.length > 3
						: l.email.length > 3 && e.target.value.length > 3;
				return {
					...loginForm,
					email: field === "email" ? e.target.value : l.email,
					password: field === "password" ? e.target.value : l.password,
					formStatus: status
				};
			});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		dispatch(login(loginForm));
		
	};


	useEffect(() => {
		if (isLoggedIn) {
			if (sessionStorage.getItem("location")) {
				navigate(sessionStorage.getItem("location"));
			} else {
				navigate("/admin/dashboard");
			}
		}
	}, [isLoggedIn]);

	return (
		<div className="min-h-screen ">
			{/* <!-- From Uiverse.io by pharmacist-sabot -->  */}
			<div className="justify-self-center mt-15">
				<div className="container">
					<div className="card">
						<a className="login">Log In</a>
						<div className="inputBox">
							<input
								type="text"
								value={loginForm.email}
								onChange={(e) => handleLogin(e, "email")}
								required="required"
							/>
							<span className="user">Username</span>
						</div>
						<div className="inputBox">
							<input
								type="password"
								value={loginForm.password}
								onChange={(e) => handleLogin(e, "password")}
								required="required"
							/>
							<span>Password</span>
						</div>
						{formError && (
							<div id="toolTip" className="flex hide justify-center">
								<button
									id="incorrectLoginButton"
									className="justify-content-center group mt-5 relative inline-flex items-center justify-center p-0.5 mb-2 mr-2 text-sm font-medium text-gray-900 rounded-lg group bg-linear-to-br from-cyan-200 to-cyan-500 group-hover:from-sky-500 group-hover:to-cyan-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-purple-200 dark:focus:ring-purple-800"
									onClick={() => navigate("/signup")}
								>
									<span className="relative px-5 py-2.5 transition-all ease-in duration-200 bg-white dark:bg-gray-900 rounded-md group-hover:bg-opacity-0">
										Invalid Credentials
									</span>
									<div className="ease-in duration-300 opacity-0 group-hover:block group-hover:opacity-100 transition-all">
										<div className="ease-in-out duration-500 -translate-y-4 pointer-events-none transition-all group-hover:-translate-y-16 absolute left-1/2 z-50 flex -translate-x-1/2 flex-col items-center rounded-sm text-center text-sm text-slate-300 before:-top-2">
											<div className="rounded-sm bg-black py-1 px-2">
												 <p className="whitespace-nowrap">No Account? <br/> Click to Sign Up</p>
                      
											</div>
											<div className="h-0 w-fit border-l-8 border-r-8 border-t-8 border-transparent border-t-black"></div>
										</div>
									</div>
								</button>
							</div>
						)}
						<Link to="/forgotPassword" className="text-accent">Forgot Your Password?</Link>
						<button onClick={handleSubmit} className="enter text-accent">
							Enter
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Login;
