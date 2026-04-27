import userModel from "../users/userModel.js";
import jwt from "jsonwebtoken";

const me = async (req, res, next) => {
	const { _id } = req.user;
	try {
		const user = await userModel.findOne({ _id: _id });
		if (!user) {
			res.status(401).json({ success: false, user: null });
		}

		res.status(200).json({
			success: true,
			user: {
				id: user._id,
				firstName: user.firstName,
				lastName: user.lastName,
				email: user.email,
				username: user.username,
				avatar: user.avatar,
				securityQuestion: user.securityQuestion,
				securityQuestionAnswer: user.securityQuestionAnswer,
				roles: user.roles,
				tokens: [user.tokens],
				status: user.status,
				bannedAt: user.bannedAt,
				bannedReason: user.bannedReason
			}
		});
	} catch (err) {
		console.log(err);
		res
			.status(500)
			.json({ success: false, message: "There was an error. ☠️💩" });
	}
};

export default me;

