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

The Code0 VS Code extension was used during selected development activities.

1. **Project planning:** Used Code0 to explore the initial CareerTrack dashboard structure and feature requirements. Reviewed the proposed structure before implementation.

2. **Initial UI generation:** Used Code0 to assist with generating the initial React dashboard structure. Reviewed and adapted the generated code during development.

3. **Component development:** Used Code0 to assist with component-related development, including the dashboard layout. Independently checked the resulting files and integrated the required components.

**Independent verification:** Tested the application in the browser, checked backend API responses using Postman, verified MongoDB persistence, and manually debugged and corrected implementation issues.

## Known Limitations
- The application does not currently include user authentication.
- A running MongoDB server and backend are required.
- Edit functionality currently allows updating company, job role, and status.

## Future Enhancements
- User authentication.
- Application deadline reminders.
- Charts showing application progress.
- Export application records.