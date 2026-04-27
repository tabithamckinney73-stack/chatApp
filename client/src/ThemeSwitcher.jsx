import { useState, useEffect } from "react";

const themeSwitcher = () => {
	// const [isDarkMode, setIsDarkMode] = useState(
	// 	sessionStorage.getItem("theme") === "valentine"
	// ); // Determine initial state based on localStorage

	const toggleTheme = (theme) => {
		sessionStorage.setItem("theme", theme);
		document.body.setAttribute("data-theme", sessionStorage.getItem("theme")); // Update the body attribute
	};

	useEffect(() => {
		document.body.setAttribute("data-theme", sessionStorage.getItem("theme"));
	}, []);

	return (
		<>
			<div className="dropdown dropdown-hover">
				<div tabIndex={0} role="button" className="btn m-1 mt-3 h-8">
					Theme
				</div>
				<ul
					tabIndex="-1"
					className="dropdown-content menu bg-base-100 rounded-box z-1  w-52 p-2 shadow-sm"
				>
					{[
						"synthwave",
						"cmyk",
						"dracula",
						"forrest",
						"acid",
						"realocean",
						"calmlord",
						"coretoast",
						"almostdragon",
						"valentined",
						"gloom",
						"purplecity",
						"softsky",
						"livingpasta",
						"MidnightHorizon",
						"magicalhill",
						"dar"
					].map((theme) => (
						<li key={theme}>
							<a onClick={() => toggleTheme(theme)}>{theme}</a>
						</li>
					))}
				</ul>
			</div>
			{/* <input
				type="checkbox"
				checked={isDarkMode}
				onChange={toggleTheme}
				className="toggle theme-controller mr-15"
			/> */}
			{/* <body data-theme={sessionStorage.getItem('theme') || carmellatte}>
      <div id="root"></div>
    </body> */}
		</>
	);
};

export default themeSwitcher;
