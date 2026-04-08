

## Assignment Submission Portal

A React application with mock authentication, student and teacher dashboards, and localStorage persistence.

### Pages & Navigation
- **Login Page** – Toggle between Student/Teacher login forms with hardcoded credential validation
- **Student Dashboard** – View assignments, upload files, submit work
- **Teacher Dashboard** – Create assignments, view all submissions
- Conditional rendering for routing (login → dashboard based on role), logout button on dashboards

### Authentication (Mock)
- Student: email `student@gmail.com` / password `1234`
- Teacher: username `admin` / password `1234`
- Store logged-in user role in state; redirect to appropriate dashboard

### Student Dashboard Features
- Assignment list showing title, deadline, and color-coded status:
  - 🟡 Yellow = Pending
  - 🟢 Green = Submitted
  - 🔴 Red = Late (auto-detected when deadline has passed)
- File upload input (`type="file"`) per assignment, storing file name in state
- Submit button that records submission date and marks as Submitted

### Teacher Dashboard Features
- Form to add new assignment (title + date picker for deadline)
- Table of all assignments with their details
- View student submissions showing file name and submission date

### State & Persistence
- All assignment data managed in top-level App component state
- Passed down via props to child components
- Synced to `localStorage` on every change

### UI
- Clean card-based layout using Tailwind (already configured in project)
- Status badges with green/red/yellow color coding
- Responsive design for desktop and mobile

