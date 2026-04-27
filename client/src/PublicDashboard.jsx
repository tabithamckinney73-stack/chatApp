import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useSelector } from "react-redux";

const PublicDashboard = () => {
	const navigate = useNavigate();
	// const location = useLocation();
	// sessionStorage.setItem("location", location.pathname);
	const { isLoggedIn } = useSelector((state) => state.auth);

	// useEffect(() => {
	// 	if (isLoggedIn) {
	// 		if (sessionStorage.getItem("location")) {
	// 			navigate(sessionStorage.getItem("location"));
	// 		} else {
	// 			navigate("/admin/dashboard");
	// 		}
	// 	}
	// }, [isLoggedIn]);
	return (
		<div className="min-h-screen min-w-full">
			<div className="card bg-base-100 min-w-full mt-15 ">
				<figure>
					<img
						src={new URL("./assets/home-background.jpeg", import.meta.url).href}
						alt="background"
						className="w-full "
					/>
				</figure>
				<div className="card-body text-center">
					<h2 className="text-5xl font-extrabold mingLiu tracking-wide text-[#e86db4] text-center place-content-start mb-5">
						Beyond the Firewall: Your Access Awaits at CTL+ALT+CAFFINE
					</h2>
					<p className="font-extrabold tracking-wider text-xl mv-boli leading-8 text-[#26d4ff] content-end">
						Tired of the sterile, corporate glow of mainstream tech? Yearning
						for a space where raw talent thrives in the shadows? Then step into
						CTL+ALT+CAFFINE, the clandestine network built by hackers, for
						hackers. This isn't your average social media platform. Here, lines
						blur between code and chaos. You'll find veterans whispering tales
						of daring exploits alongside fresh-faced recruits eager to learn the
						secrets of the craft. Dive into real-time discussions on everything
						from zero-day vulnerabilities to elegant obfuscation techniques - no
						topic is off limits in our digital underground. CTL+ALT+CAFFINE
						isn't just about sharing knowledge; it's about forging connections
						that transcend the conventional. It's a breeding ground for
						innovation, where ambitious projects are hatched and brought to life
						under the cloak of anonymity. And if you crave the thrill of live
						action, keep your eyes peeled for whispers about DevCon – an
						exclusive annual gathering where the elite converge to push
						boundaries and rewrite the rules. Be warned: once you enter
						CTL+ALT+CAFFINE, there's no turning back. The code beckons…
					</p>
					<div className="card-actions justify-end">
						<Link to="/login">
							<button className="btn btn-primary">Get Started</button>
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
};

export default PublicDashboard;
