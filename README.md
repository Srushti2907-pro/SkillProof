# SkillProof – Student Skill Portfolio Platform

**Show Your Skills. Prove Your Growth.**

SkillProof is a student portfolio platform that helps students showcase their skills, projects, certificates and achievements in one place. Students can create an account, manage their profile and share their public portfolio through a link.

## Features

- **User Registration and Login:** Create an account and securely log in.
- **Student Profile:** Add and update personal and academic information.
- **Skills Management:** Add, view and delete skills.
- **Project Management:** Showcase projects with descriptions, technologies and GitHub links.
- **Certificate Management:** Add certificates, issuing organisations and credential links.
- **Public Portfolio:** Generate a shareable portfolio page accessible without logging in.
- **Secure Authentication:** Password hashing with bcryptjs and token-based authentication using JWT.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

## Project Structure

```text
SkillProof/
├── client/
│   └── src/
│       ├── pages/
│       │   ├── Dashboard.jsx
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   └── PublicPortfolio.jsx
│       ├── App.jsx
│       └── App.css
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Srushti2907-pro/SkillProof.git
cd SkillProof
```

### 2. Setup the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Add your own MongoDB Atlas connection string and a secure JWT secret.

Start the backend:

```bash
npm run dev
```

### 3. Setup the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Overview

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a student |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/profile` | Get student profile |
| PUT | `/api/auth/profile` | Update profile |
| GET | `/api/skills` | View skills |
| POST | `/api/skills` | Add a skill |
| DELETE | `/api/skills/:skill` | Delete a skill |
| GET | `/api/projects` | View projects |
| POST | `/api/projects` | Add a project |
| DELETE | `/api/projects/:id` | Delete a project |
| GET | `/api/certificates` | View certificates |
| POST | `/api/certificates` | Add a certificate |
| DELETE | `/api/certificates/:id` | Delete a certificate |
| GET | `/api/public/:id` | View public portfolio |

## Security

- Passwords are hashed using bcryptjs.
- JWT authentication protects private user operations.
- Environment variables store sensitive configuration.
- User passwords are excluded from profile and public portfolio responses.

## Future Improvements

- Profile photo upload.
- Search and discover student portfolios.
- Skill proficiency levels.
- Portfolio customisation.
- Deployment for public access.
## Screenshots

### Homepage
![SkillProof Homepage](screenshots/01-homepage.png)

### Login Page
![Login Page](screenshots/02-login.png)

### Student Dashboard
![Dashboard](screenshots/03-Dashboard-overview.png)

### Projects and Certificates
![Projects and Certificates](screenshots/04-projects-cerrtificates.png)

### Public Portfolio
![Public Portfolio](screenshots/05-public-portfolio.png)
## Author

**Srushti Petkar**

GitHub: [Srushti2907-pro](https://github.com/Srushti2907-pro)

---

*SkillProof – Show Your Skills. Prove Your Growth.*
## AI Development Experience – Code0

I used the Code0 VS Code extension during the development of SkillProof to improve code quality, review security, and understand the project structure.

### Development Activities

**1. Repository Setup and Instructions**
- Used Code0 `/init` to generate repository-specific Copilot instructions.
- It documented the project architecture, development commands, and coding conventions.
- I reviewed the generated instructions.

**2. Backend Security Review**
- Used Code0 to review the backend for security and validation issues.
- It identified areas for improvement, including public profile data exposure, weak registration validation, and API error handling.
- I reviewed the suggestions and selected improvements relevant to my project.

**3. Authentication and Public Portfolio Improvements**
- Used Code0 to help improve registration and login input validation.
- Updated the public portfolio route to return only the required profile fields instead of exposing unnecessary account information.
- Reviewed and applied the suggested changes.

### Independent Testing and Verification

I independently tested the important changes:
- Verified that existing user login still works.
- Tested registration with a weak password and confirmed that it is rejected.
- Tested an invalid email address and confirmed that validation works.
- Opened the public portfolio and verified that the profile, skills, projects, and certificates are displayed correctly.

Code0 assisted with development and review, while I reviewed the suggestions, applied the changes, and manually tested the results.

## Known Limitations

- No automated test suite is currently implemented.
- Password reset and email verification are not available.
- JWT tokens are stored in browser localStorage.
- Login rate limiting and advanced API security controls are not implemented.
- The application is currently configured for local development and has not been deployed publicly.