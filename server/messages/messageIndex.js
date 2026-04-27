import { Router } from "express";
import passport from "passport";
import messageCreate from "./messsageCreate.js";
import messageReadMany from "./messageReadMany.js";
import messageEdit from "./messageEdit.js"

const messageIndex = Router();

// Create
// todo add passport back
messageIndex.post("/", passport.authenticate("jwt", { session: false }), messageCreate
);

// Get All Messages
messageIndex.get("/:channelName",	passport.authenticate("jwt", { session: false }), messageReadMany
);

// Message Edit
messageIndex.post("/edit", messageEdit)

export default messageIndex;
