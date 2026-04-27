import passport from "passport";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import userModel from "../users/userModel.js"

const jwtSecret = process.env.JWT_SECRET || "secret";

// JWT strategy options
const opts = {
	jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
	secretOrKey: jwtSecret,
	passReqToCallback: true
};

passport.use(
	new JwtStrategy(opts, async (req, jwtPayload, done) => {
		try {
			const token = req.headers.authorization.split(" ")[1];

			const user = await userModel.findById({
				_id: jwtPayload._id,
				"tokens.token": token
			});
			if (!user) {
				return done(null, false);
			}
			return done(null, user);
		} catch (err) {
			console.log(err);
			return done(err, null);
		}
	})
);
