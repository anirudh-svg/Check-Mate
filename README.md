# CheckMate — Event & Business Management Platform

**Live Demo:** [CheckMate App](https://incredible-kingfisher-539.convex.app/)

CheckMate is a full-stack **event and business planning platform** built for institutes, NGOs, and companies.  
It helps teams **organize, collaborate, and manage events seamlessly** — from creating groups and hosting meetings to handling payments and reminders — all in one place.

---

## Features

### Group Management
- Create and manage event groups (Organizers, Participants, Volunteers)
- Role-based access for better coordination

### Event Planning & Hosting
- Schedule and manage upcoming events
- Host meets with embedded video links or external integrations
- Calendar integration for reminders and deadlines

### Payments & Registrations
- Integrated payment gateway for event ticketing and donations
- Secure and transparent transaction flow

### Logs & Notifications
- Automated email and in-app notifications
- Event updates, reminders, and announcements

### Calendar & Reminders
- Personal event dashboard
- Add, view, or edit upcoming events
- Smart reminders for tasks or payments






## Installation & Setup

### Clone the Repository
```bash
git clone https://github.com/<your-username>/checkmate-event-management-platform.git
cd checkmate-event-management-platform
2️⃣ Install Dependencies
bash
Copy code
npm install
3️⃣ Configure Environment Variables
Create a .env file in the root directory and add:

ini
Copy code
MONGO_URI=<your_mongodb_connection_string>
FIREBASE_API_KEY=<your_firebase_key>
RAZORPAY_KEY=<your_razorpay_key>
JWT_SECRET=<your_secret>
4️⃣ Run the App
bash
Copy code
npm run dev
Your app will start on http://localhost:3000

Folder Structure
csharp
Copy code
checkmate-event-management-platform/
│
├── client/             # Frontend (React + Tailwind)
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── assets/
│   │   └── App.jsx
│
├── server/             # Backend (Node + Express)
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   └── server.js
│
├── .env.example
├── package.json
└── README.md
Future Enhancements
AI-powered event recommendations

Analytics dashboard for organizers

Multi-language support

Integrate Google Calendar & Zoom APIs

Community-driven discussion board

Contributing
Contributions are always welcome!
Fork the repo → Create a new branch → Commit your changes → Submit a PR 