import mongoose from "mongoose";
import channelSchema from "./channelSchema.js";

channelSchema.set("toJSON", {
	transform: (doc, ret, options) => {
		ret.id = ret._id;
		delete ret._id;
		delete ret.__v;
		return ret;
	}
});

const channelModel = mongoose.models.channels || mongoose.model("channels", channelSchema);
export default channelModel;
