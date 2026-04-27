import mongoose from "mongoose";
import dmMessageSchema from "./dmMessageSchema.js";

dmMessageSchema.set("toJSON", {
	transform: (doc, ret, options) => {
		ret.id = ret._id;
		delete ret._id;
		delete ret.__v;
		return ret;
	}
});

const dmMessage = mongoose.model("dmMessage", dmMessageSchema);
export default dmMessage;
