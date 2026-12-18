# CareerTrack – Job Application Management System

## Project Description
CareerTrack is a MERN stack web application that helps job seekers manage and track their job applications in one place.

## Features
- Dashboard with application summary cards.
- Add new job applications.
- View all saved applications.
- Edit existing application details.
- Delete applications.
- Search applications by company or job role.
- Filter applications by status.
- Data persistence using MongoDB.
- Backend API error handling and form validation.
- Automatic dashboard count updates.

## Dashboard Preview

![CareerTrack Dashboard](CareerTrack-Dashboard.png)

## Technologies Used
- **Frontend:** React.js, HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **API Testing:** Postman
- **Development Tools:** VS Code, Code0 extension, Git, GitHub

## Project Structure

```text
CareerTrack/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
├── backend/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── CareerTrack-Dashboard.png
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Community Server

### 1. Clone the Repository

```bash
git clone https://github.com/Sathwika-2603/CareerTrack.git
cd CareerTrack
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/careertrack
```

Start the backend:

```bash
node server.js
```

The backend runs at `http://localhost:5000`.

### 3. Frontend Setup

Open a second terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

Make sure MongoDB and the backend server are running before using the application.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Get all applications |
| POST | `/api/applications` | Add an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

## Testing

- Tested application creation and retrieval using Postman.
- Tested update and delete API operations.
- Verified that application data remains available after refreshing the dashboard.
- Tested frontend search and status filtering.
- Tested Edit and Delete functionality through the dashboard.
- Verified dashboard summary counts update after changes.

## AI-Assisted Development – Code0

Code0 was used as an AI coding assistant during selected stages of CareerTrack development.

The following activities were performed:

1. **Frontend Dashboard Planning:** Generated and reviewed a 10-task dashboard implementation plan. The tasks were not executed.
2. **Frontend Code Review:** Reviewed `AddApplicationForm.jsx`, `RecentApplicationsTable.jsx`, and `App.jsx` and provided improvement suggestions.
3. **Backend Code Review:** Reviewed `server.js`, `Application.js`, and `applicationRoutes.js` and suggested improvements to validation, CRUD operations, and error handling.

**Independent Verification:** I reviewed the AI-generated suggestions and independently tested the application through the browser and Postman.

**Detailed Documentation:** See [Code0 Development Documentation](Code0-Development-Documentation.md).

**Screenshot Evidence:** Available in the `Code0-Evidence` folder.

## Known Limitations
- The application does not currently include user authentication.
- A running MongoDB server and backend are required.
- Edit functionality currently allows updating company, job role, and status.

## Future Enhancements
- User authentication.
- Application deadline reminders.
- Charts showing application progress.
- Export application records.