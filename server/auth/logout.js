import userModel from "../users/userModel.js";


const logout = async (req, res) => {
	console.log(req.user)


	const logoutUser = await userModel.findOneAndUpdate({ _id: req.user._id },	{ tokens: [] },	{ new: true });
	console.log(logoutUser);
	try {
		res
			.status(200)
			.json({ success: true, message: "Logged out successfully." });
	} catch (err) {
		res.status(500).json({ success: false, message: "There was an error" });
	}
	// TODO: USE REQ.LOGOUT?
	// req.logout(function(err) {
	//   if (err) { return next(err); }
	//   res.redirect('/')
	// })
};

export default logout;
