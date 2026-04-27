import { Router } from "express";
import passport from "passport"
import channelCreate from "./channelCreate.js";
import channelReadMany from "./channelReadMany.js"
import markChannelRead from "./markChannelRead.js"
import banUserInChannel from "./banUserInChannel.js";

const channelIndex = Router();

// Create 
// todo add passport back
channelIndex.post("/",  channelCreate);

// Get All Channels
channelIndex.get("/", passport.authenticate("jwt", { session: false}), channelReadMany)

channelIndex.post("/mark-read", passport.authenticate("jwt", { session: false}), markChannelRead)

channelIndex.post("/:channelName/ban", passport.authenticate("jwt", { session: false }), banUserInChannel)

export default channelIndex;
