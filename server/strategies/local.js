import passport from "passport";
import { Strategy } from "passport-local";
import userModel from "../users/userModel.js";
import * as argon2 from "argon2";

passport.serializeUser((user, done) => {
	done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
	try {
		const findUser = await userModel.find({ _id: id });

		if (!findUser) {
			throw new Error("Invalid credentials");
		}
		done(null, findUser);
	} catch (err) {
		done(err, null);
	}
});

export default passport.use(
	new Strategy({ usernameField: "email" }, async (email, password, done) => {
		try {
			const user = await userModel.findOne({ email: email });

			if (!user) {
				throw new Error("Invalid Credentials");
			}
			console.log(user.password)
			const isPasswordCorrect = await argon2.verify(user.password, password);

			if (!isPasswordCorrect) {
				throw new Error("Invalid Credentials");
			}
			done(null, user);
		} catch (err) {
			done(err, null);
		}
	})
);
