# College Event Management System

## About the Project
The College Event Management System is a backend project developed to manage college events. It allows users to register and log in securely and provides APIs to create, view, update, and delete college events.

## Features
- User Registration
- User Login
- JWT Authentication
- Create New Events
- View All Events
- View Single Event
- Update Event Details
- Delete Events

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Postman

## Project Structure

```text
Project/
│
├── config/
│   └── database.js
│
├── controllers/
│   ├── authController.js
│   └── eventController.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   ├── User.js
│   └── Event.js
│
├── routes/
│   ├── authRoutes.js
│   └── eventRoutes.js
│
├── .env
├── .gitignore
├── package.json
└── server.js
```

## Installation and Setup

1. Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

2. Open the project folder:

```bash
cd Project
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

5. Start the server:

```bash
npm run dev
```

The server will run at:

```text
http://localhost:5000
```

## API Testing

All APIs can be tested using Postman.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login a user |
| POST | `/api/events/` | Create an event |
| GET | `/api/events/` | Get all events |
| GET | `/api/events/:id` | Get a single event |
| PUT | `/api/events/:id` | Update an event |
| DELETE | `/api/events/:id` | Delete an event |

JWT Bearer Token authentication is required for event management APIs.

## Database
MongoDB is used to store user and event information. Mongoose is used to manage database operations.

## Author
**Vivek**
**Nittin Sharma**
**Firoz Khan**

Developed as a B.Tech academic project.
