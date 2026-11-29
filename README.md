# ConnectSphere – Real-Time Chat Application

ConnectSphere is a real-time chat application built using **Node.js, Express.js, MongoDB, and Socket.IO**. It provides secure user authentication, role-based access control, notes management, and real-time messaging.

The project demonstrates backend development concepts such as REST APIs, JWT authentication, password hashing, database operations, middleware, event-driven programming, and WebSocket communication.

---

## Features

### 1. User Authentication
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Protected API routes.

### 2. Role-Based Access Control (RBAC)
- Different access permissions for different user roles.
- Admin-only routes.
- Authorization middleware to restrict unauthorized access.

### 3. Notes Management
- Create notes.
- View saved notes.
- Update existing notes.
- Delete notes.
- Users can access their own notes through protected routes.

### 4. Real-Time Chat
- Real-time messaging using Socket.IO.
- Multiple users can join the chat.
- Messages are broadcast to connected users.
- Join and disconnect notifications.
- General chat room functionality.

### 5. Event-Driven Programming
- Node.js EventEmitter is used to handle custom events.
- Message events are emitted when users send messages.
- Event listeners handle message-related logs.

### 6. Terminal Logging
- Chalk is used for colored terminal output.
- Displays server status, user connections, messages, and errors.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML | Chat interface structure |
| CSS | Styling |
| JavaScript | Application logic |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| bcrypt | Password hashing |
| JWT | Authentication |
| Socket.IO | Real-time communication |
| EventEmitter | Event-driven programming |
| Chalk | Colored terminal logs |

---

## Project Structure

```text
ConnectSphere/
│
├── config/
│   └── db.js
│
├── middleware/
│   └── auth.js
│
├── public/
│   └── chat.html
│
├── routes/
│   ├── auth.js
│   └── notes.js
│
├── utils/
│   └── eventEmitter.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

---

## Installation & Setup

### 1. Download the Project

Download the repository as a ZIP file from GitHub and extract it on your computer.

### 2. Open the Project

Open the extracted `ConnectSphere` folder in Visual Studio Code.

### 3. Install Dependencies

Open the VS Code terminal and run:

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and add:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017
DB_NAME=connectsphere
JWT_SECRET=your_secret_key
```

Replace `your_secret_key` with your own secret value. Do not upload your `.env` file to GitHub.

### 5. Start MongoDB

Make sure MongoDB is installed and running on your system.

### 6. Run the Application

```bash
npm start
```

### 7. Open the Application

Open your browser and visit:

**http://localhost:5000**

For the real-time chat interface, open:

**http://localhost:5000/chat.html**

---

## API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Login an existing user |

### Protected APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/protected` | Access protected route |
| GET | `/api/admin` | Access admin-only route |

### Notes APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/notes` | Create a note |
| GET | `/api/notes` | Get user's notes |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

**Note:** Protected endpoints require a valid JWT token in the Authorization header.

```text
Authorization: Bearer YOUR_TOKEN
```

---

## Screenshots

### 1. Terminal Output

Shows server startup, MongoDB connection, user connections, and message event logs.

![Terminal Output](screenshots/terminal.png)

### 2. Real-Time Chat Interface

Demonstrates real-time communication between multiple users.

![Real-Time Chat](screenshots/chat.png)

### 3. User Authentication

Demonstrates user registration and login functionality.

![Signup](screenshots/signup.png)
![Authentication](screenshots/login.png)

### 4. Admin Access

Demonstrates role-based access control and admin-only routes.

![Admin Access](screenshots/admin.png)

### 5. Notes Management

Demonstrates creating, viewing, updating, and deleting notes.

![Notes Create](screenshots/notes-create.png)
![Notes List](screenshots/notes-list.png)
![Notes Update](screenshots/notes-update.png)
![Notes Delete](screenshots/notes-delete.png)

---

## Testing

The following functionalities were tested:

- [x] User registration
- [x] User login
- [x] Password hashing using bcrypt
- [x] JWT authentication
- [x] Protected API routes
- [x] Role-based authorization
- [x] Admin-only route access
- [x] Notes CRUD operations
- [x] Real-time messaging with multiple users
- [x] Socket.IO room functionality
- [x] EventEmitter message events
- [x] Colored terminal logs using Chalk

---

## Security Features

- Passwords are stored in hashed form using bcrypt.
- JWT tokens are used to authenticate users.
- Protected routes prevent unauthorized access.
- Role-based middleware restricts admin functionality.
- Environment variables are used to store sensitive configuration values.

---

## Learning Outcomes

Through this project, I learned and implemented:

- Backend development using Node.js and Express.js.
- REST API creation and handling.
- MongoDB database connectivity and CRUD operations.
- Password encryption through bcrypt hashing.
- JWT authentication and authorization.
- Role-Based Access Control (RBAC).
- Real-time communication using Socket.IO.
- Event-driven programming using EventEmitter.
- Terminal logging using Chalk.

---

## Author

**Ditya Manral**

GitHub: [DityaManral11](https://github.com/DityaManral11)

Project: [ConnectSphere](https://github.com/DityaManral11/ConnectSphere)

---

## Acknowledgement

This project was developed as part of the Web Development III Lab Assignment to gain practical experience with backend development, authentication, database management, and real-time communication using Node.js technologies.