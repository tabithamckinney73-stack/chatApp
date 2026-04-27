import userModel from "./userModel.js";
import { hasRole } from "../utils/hasRole.js";

const banUsersGlobally = async (req, res) => {
	try {
		const { targetUserId, reason } = req.body;
		const actingUser = req.user;
		console.log("Globally ban users", actingUser, targetUserId, reason)
		if (!hasRole(actingUser, "admin")) {
			return res.status(403).json({
				success: false,
				message: "Only admins can globally ban users"
			});
		}
		const updatedUser = await userModel.findByIdAndUpdate(
			targetUserId,
			{
				status: "banned",
				bannedReason: reason || "",
				bannedAt: new Date()
			},
			{ new: true }
		);
		if (!updatedUser) {
			return res.status(404).json({
				success: false,
				message: "User not found"
			});
		}
		return res.json({
			success: true,
			message: "User globally banned (read-only account)",
			user: updatedUser
		});
	} catch (err) {
		console.error(err);
		return res
			.status(500)
			.json({ success: false, message: "There was an error" });
	}
};
export default banUsersGlobally;
