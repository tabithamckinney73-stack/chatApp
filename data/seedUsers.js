import "dotenv/config";
import axios from "axios";
import { generateUsers } from "./generateUsers.js";

const numberOfUsers = 4;
// const users = generateListings(numberOfListings)
const users = generateUsers(numberOfUsers);
let interval = null;
let index = 0;

const createUser = async () => {
	if (index < numberOfUsers) {
		const response = await axios.post(
			`${process.env.SERVER_URL}/users/`,
			users[index]
		);
		console.log(response.data)
		index++;
	} else {
		clearInterval(interval);
	}
};
interval = setInterval(createUser, 1000);
