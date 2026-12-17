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

## Technologies Used
- **Frontend:** React.js, HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **API Testing:** Postman
- **Development Tools:** VS Code, Code0 extension

## Project Structure
```text
CareerTrack/
├── frontend/
│   └── src/
├── backend/
│   ├── models/
│   ├── routes/
│   └── server.js
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Community Server

### Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend folder with:
```env
PORT=5000
```

Start the backend:
```bash
node server.js
```

### Frontend Setup
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/applications | Get all applications |
| POST | /api/applications | Add an application |
| PUT | /api/applications/:id | Update an application |
| DELETE | /api/applications/:id | Delete an application |

## Testing
- Tested application creation and retrieval using Postman.
- Tested update and delete operations.
- Verified that application data remains available after refreshing the dashboard.
- Tested frontend search and status filtering.
- Verified dashboard summary counts.

## AI-Assisted Development
The Code0 VS Code extension was used during selected development activities, including initial project planning and code generation. Generated code was reviewed, integrated, and tested independently. Manual development and debugging were also performed.

## Known Limitations
- Application data is currently managed locally without user authentication.
- The application requires a running MongoDB server and backend.
- Edit functionality currently updates company, job role, and status.

## Future Enhancements
- User authentication.
- Application deadline reminders.
- Charts showing application progress.
- Export application records.

