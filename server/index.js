import "dotenv/config.js"
import express from "express"
import cors from "cors";
import passport from "passport";
import cookieParser from "cookie-parser";
import session from "express-session";
import mongoose from "mongoose"
import {app, server, io} from "./socket.js"
import authIndex from "./auth/authIndex.js";
import userIndex from "./users/userIndex.js";
import channelIndex from "./channels/channelIndex.js";
import messageIndex from "./messages/messageIndex.js";
import conversationIndex from "./conversations/conversationIndex.js"
import "./strategies/local.js";
import "./strategies/jwt.js";


// const app = express();
const port = process.env.PORT;
const cookieSecret = process.env.COOKIE_SECRET || "secret";
const sessionSecret = process.env.SESSION_SECRET || "secret";

app.use(express.json());
app.use(cookieParser(cookieSecret));
app.use(cors());
app.disable("x-powered-by");

// Session
app.use(
	session({ secret: sessionSecret, resave: false, saveUninitialized: true })
);


// // Passport config
app.use(passport.initialize());
app.use(passport.session());

app.get("/", (req, res) => {
	res.send("Hello World!");
});

	io.on("connect", () => {
		console.log("connected");
	});


app.use("/auth", authIndex)
app.use("/users", userIndex)
app.use("/channel", channelIndex)
app.use("/message", messageIndex)
app.use("/conversation", conversationIndex)

try {
	const mongodbURI = process.env.MONGODB_URI || ""
	await mongoose.connect(mongodbURI)
	console.log(`CTL+ALT+CAFFINE connected to database at ${mongodbURI}`)
	
	server.listen(port, () => {
		console.log(`CTL+ALT+CAFFINE listening on port ${port}`);
	});


	} catch (err) {
		console.log(err)
	}
