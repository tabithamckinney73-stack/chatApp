import userModel from "../users/userModel.js";
import jwt from "jsonwebtoken";
import * as argon2 from "argon2";
import { io } from "../socket.js"

const jwtSecret = process.env.JWT_SECRET || "secret";
const tokenExpiration = process.env.TOKEN_EXPIRATION || 60 * 60 * 24 * 4; // 1 day **Time Recorded In Seconds** (60 seconds, times 60 minutes, times 24 hours, times 1 day)

const cookieOptions = {
	httpOnly: true,
	secure: false,
	signed: true,
	mexAge: tokenExpiration,
	sameSite: "none",
	domain: "localhost",
	path: "/"
};

const createToken = (user) => {
	return jwt.sign(user, jwtSecret, { expiresIn: tokenExpiration });
};

const login = async (req, res, next) => {
	const { _id } = req.user;
	try {
		// Get complete user document from MongoDB
		const user = await userModel.findOne({ _id: _id });

		if (!user) {
			return res
				.status(404)
				.json({ success: false, message: "user not found" });
		}
		// Add user info (from registration) to the payload
		const userPayload = {
			_id: user._id,
			firstName: user.firstName,
			lastName: user.lastName,
			username: user.username
		};

		const tokenString = createToken(userPayload);

		// Store token in user.tokens array
		const tokenObject = { token: tokenString };
		if (user.tokens) {
			user.tokens.push(tokenObject);
		} else {
			user.tokens = [tokenObject];
		}
		 user.save();

		 // Get List Of Users
		 const users = await userModel.find({})
		 // Emit Socket User Login Event
		 io.emit("user-login", users)
		// Send JWT token as cookie and in response
		res.cookie("token", tokenString, cookieOptions);
		res
			.status(200)
			.json({
				success: true,
				user: {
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
				},
				token: tokenString
			});
	} catch (err) {
		console.log(err);
		res
			.status(500)
			.json({ success: false, message: "There was an error ☠️💩" });
	}
};

export default login;