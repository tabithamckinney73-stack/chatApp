import { faker } from "@faker-js/faker";

const generateUser = () => {
    const firstName = faker.person.firstName()
    const lastName = faker.person.lastName()
    return {
			firstName: firstName,
			lastName: lastName,
			email: faker.internet.email({
				firstName: firstName,
				lastName: lastName,
				provider: "google.com",
				allowSpecialCharacters: false
			}),
			// phone: faker.phone.number({ style: "national" }),
			username: faker.internet.username({
				firstName: firstName,
				lastName: lastName
			}),
			password: "test",
			securityQuestion: "Name a favorite book, movie, song, or album and why it holds special meaning for you.",
			securityQuestionAnwer: "Moon",
			roles: faker.helpers.arrayElements(
				[
					"Moderator", "User"
				],
				1
			)
		};
};

export const generateUsers = (length) => {
	const users = [];
	// Array.from({ length: length}).forEach(() => {
	//   users.push(generateUser())
	// })

	for (let i = 0; i < length; i++) {
		users.push(generateUser());
	}
	return users;
};
