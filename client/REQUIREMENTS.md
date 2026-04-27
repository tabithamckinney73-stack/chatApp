
# Chat Project

## Requirements MVP (Minimal Viable Product)

### Data

* MongoDB
* UserSchema
* ChannelSchema
* MessageSchema

### Navbar

* Login button
* App logo or Name
* Profile element with avatar
* Logout

### Public: Main page

* A single, minimal splash page is all that is necessary for the public side. Could even just be a login.

### Login

* Login form for admin that goes to dashboard/main app
* Should have all login functionality that we have been creating on previous apps
* The user should not be able to see any of the chat app private pages without being logged in

### Private: Channels

* List channels in a side nav
* Should be able to click on a channel and navigate to the messages in that channel in the main content

### Private: Messages

* Main content in the middle
* Should only show messages for the current channel
* If there are no messages it should show a system message that there are no regular messages
* Message blocks should show the message body, the username of the user who submitted it, the user's avatar, and the timestamp it was submitted (createdAt)
* Should have an input for the user to enter messages into that channel

### Private: Users

* List all users on right side nav

## Technical

* MERN
* react-router
* Redux Toolkit
* CRUD
* Tailwind
* Any CSS framework built on Tailwind is an option. DaisyUI is not required but is used in the instructor code.
* Faker.js OR Ollama/MSTY Studio to generate users, channels, or any other data

## Optional

* On users nav, only show logged in users
* Show only last X number of messages in channel
* (Advanced) Infinite scrolling on message list to show additional messages
* Ability for a user to update their message
* Ability to "upload" an avatar for a user (will be covered in videos)
* User status message (DND, online, idle, etc). Should show on users list on right side nav
* User info page or modal when you click on a user
* Reactions (will be partially covered in videos)
* Direct messages to other users (advanced, will be partially covered in videos)
* Private channels that only users with permission can see
* Badge on channel icon of how many messages there have been since you were last there (advanced)
* Alert when you return to a channel of how many messages there have been since you were last there (advanced)
* Ability to browse channels
* Ability to ban a user. A banned user should not be able to see any of the app and instead be redirected to a banned user page.
* Banned user part 2
* * A banned user can still see DMs between users they have already interacted with
* * They are not able to see channels or channel info

## Concepts

* Be able to explain in human words what we are trying to do
* How to structure data to accomodate features
* How to get Faker to generate test/dummy data
* How to get our AI to generate test/dummy data using your data structure
* How to structure React components
* How to use react-router to route pages and control user flow, including private and admin routes
* How to get code from CSS frameworks and example sites and integrate them into your React project
* How to implement a search that checks the database for results
* How to implement a login and protect admin functionality behind the login
* How to make a website look like a chat app
* How to put the message input field at the bottom of the page
* How sockets are different than polling

## Notes

* MongoDB projection: https://www.mongodb.com/docs/manual/tutorial/project-fields-from-query-results/?interface=driver&language=nodejs
* Mongoose projection: https://www.geeksforgeeks.org/mongodb/how-to-use-mongodb-projection-in-mongoose/
* Message input: https://tailwindcss.com/docs/top-right-bottom-left
* Polling with interval: https://www.geeksforgeeks.org/reactjs/how-to-use-setinterval-method-inside-react-components/
* useInterval custom hook: https://medium.com/@sfcofc/implementing-polling-in-react-a-guide-for-efficient-real-time-data-fetching-47f0887c54a7