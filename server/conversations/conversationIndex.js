import { Router } from "express";
import passport from "passport";
import getOrCreateDm from "./getOrCreateDm.js"
import addDmMessage from "./addDmMessage.js";
import getConversation from "./getConversation.js"
import banUserInConversation from "./banUserInConversation.js";

const conversationIndex = Router();

// Create
// todo add passport back
conversationIndex.post(
	"/",
	passport.authenticate("jwt", { session: false }),
	getOrCreateDm
);

// Add dm message
conversationIndex.post("/addChat", passport.authenticate("jwt", { session: false }), addDmMessage)

conversationIndex.get("/:conversationId", getConversation)

conversationIndex.post("/:conversationId/ban", passport.authenticate("jwt", { session: false }), banUserInConversation)


export default conversationIndex;
