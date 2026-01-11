# Employee Management System (EMS)

> A full-stack employee and timesheet management application built with React Router 7, SQLite, and Schedule-X calendar.

[![React Router](https://img.shields.io/badge/React_Router-7.1.5-red?style=flat-square)](https://reactrouter.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7.3-blue?style=flat-square)](https://www.typescriptlang.org/)
[![SQLite](https://img.shields.io/badge/SQLite-3-green?style=flat-square)](https://www.sqlite.org/)
[![Schedule-X](https://img.shields.io/badge/Schedule--X-Latest-purple?style=flat-square)](https://schedule-x.dev/)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Features Deep Dive](#features-deep-dive)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Authentication](#authentication)
- [Screenshots](#screenshots)
- [Development](#development)
- [Deployment](#deployment)
- [License](#license)

## 🎯 Overview

The Employee Management System (EMS) is a modern web application designed to streamline HR operations by providing comprehensive tools for managing employees and tracking their work hours through an intuitive timesheet system.

### Key Highlights

- ✅ **All 13 Core Requirements Implemented**
- ✅ **All 12 Bonus Features Completed**
- 🔐 **Secure Authentication System**
- 📅 **Interactive Drag-and-Drop Calendar**
- 📁 **File Upload Support (Photos & Documents)**
- 🎨 **Clean, Professional UI/UX**
- 🚀 **Production-Ready Code**

## ✨ Features

### Employee Management

- **CRUD Operations**: Create, read, update, and delete employee records
- **Comprehensive Profile Fields**:
  - Personal: Name, Email, Phone, Date of Birth
  - Professional: Job Title, Department, Salary, Start/End Dates
  - Media: Profile photo upload
  - Documents: CV, ID, and other file attachments
- **Advanced Search & Filter**: Search by name, email, or job title
- **Smart Sorting**: Sort by any column (name, email, department, salary)
- **Department Filtering**: Filter employees by department
- **Pagination**: Smooth navigation with 10 items per page
- **Photo Management**: Upload and display employee photos with fallback avatars

### Timesheet Management

- **CRUD Operations**: Full timesheet lifecycle management
- **Interactive Calendar**: 
  - Schedule-X powered calendar with Day, Week, and Month views
  - Drag-and-drop to reschedule timesheets
  - Click events to edit directly
  - Color-coded events for better visibility
  - Automatic database persistence
- **Table View**: Detailed list with calculated hours
- **Employee Assignment**: Dropdown selection with search
- **Time Validation**: Ensures end time is after start time
- **Work Summary**: Add notes about work completed
- **Search & Filter**: Filter by employee or search by keywords

### Authentication & Security

- **User Registration**: Create new accounts with email validation
- **Secure Login**: Session-based authentication with encrypted passwords
- **Protected Routes**: All pages require authentication
- **User Session Management**: Persistent login across sessions
- **Profile Display**: User info shown in sidebar
- **Secure Logout**: Clean session termination

### UI/UX Features

- **Professional Sidebar Navigation**: Fixed sidebar with clear navigation
- **Responsive Design**: Works on desktop and tablet devices
- **Clean Single-Color Theme**: Professional blue color scheme
- **Smooth Animations**: Hover effects and transitions
- **Loading States**: Proper feedback during async operations
- **Error Handling**: User-friendly error messages

## 🛠 Tech Stack

### Frontend
- **React 19** - UI library
- **React Router 7** - Routing and data loading
- **TypeScript** - Type safety
- **Schedule-X** - Calendar component
- **Temporal Polyfill** - Modern date/time handling
- **Vite** - Build tool and dev server

### Backend
- **React Router Server** - Server-side rendering and API routes
- **SQLite** - Database
- **Node.js** - Runtime environment

### Development Tools
- **npm** - Package manager
- **ESLint** - Code linting
- **TypeScript Compiler** - Type checking

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Silent-bat/emschallenge.git
   cd emschallenge
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up the database**
   ```bash
   npm run setup_db
   ```

4. **Seed sample data**
   ```bash
   npm run seed
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   ```
   http://localhost:5173
   ```

### Default Login Credentials

```
Email: admin@company.com
Password: admin
```

## 📁 Project Structure

```
ems-challenge/
├── app/
│   ├── components/
│   │   ├── CalendarClient.tsx      # Calendar component
│   │   ├── EmployeeForm.tsx        # Reusable employee form
│   │   ├── Sidebar.tsx             # Navigation sidebar
│   │   └── TimesheetForm.tsx       # Reusable timesheet form
│   ├── db/
│   │   ├── getDB.ts                # Database connection
│   │   └── setup.sql               # Database schema
│   ├── routes/
│   │   ├── api.timesheets.$timesheetId/  # API endpoint
│   │   ├── employees._index/       # Employee list
│   │   ├── employees.new/          # Create employee
│   │   ├── employees.$employeeId._index/  # Edit employee
│   │   ├── timesheets._index/      # Timesheet calendar/list
│   │   ├── timesheets.new/         # Create timesheet
│   │   ├── timesheets.$timesheetId._index/  # Edit timesheet
│   │   ├── login/                  # Login page
│   │   ├── register/               # Registration page
│   │   └── logout/                 # Logout handler
│   ├── utils/
│   │   ├── auth.server.ts          # Authentication utilities
│   │   └── fileUpload.ts           # File upload handling
│   ├── app.css                     # Global styles
│   └── root.tsx                    # Root layout
├── public/
│   └── uploads/                    # Uploaded files storage
│       ├── photos/                 # Employee photos
│       └── documents/              # Employee documents
├── scripts/
│   ├── seed.js                     # Seed data script
│   └── setup_db.js                 # Database setup script
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

## 🎨 Features Deep Dive

### 1. Employee Management

#### Create/Edit Employee
- Form validation with HTML5 constraints
- Compliance checks:
  - Minimum age: 18 years old
  - Minimum salary: $30,000
  - Valid email format
  - Phone number pattern
- File uploads:
  - Single photo (JPG, PNG, GIF)
  - Multiple documents (PDF, DOC, DOCX, images)
- Real-time preview of uploaded files

#### Employee List
- 5-column table display
- Circular avatar thumbnails (40x40px)
- Fallback to initials if no photo
- Alternating row colors for readability
- Hover effects for better UX
- Click name to edit employee

#### Search & Filter
- Search bar with real-time filtering
- Filter by department dropdown
- Sort by clicking column headers
- Pagination with page navigation

### 2. Timesheet Management

#### Calendar View (Schedule-X)
- **Day View**: Hourly breakdown of a single day
- **Week View**: 7-day overview with time slots
- **Month View**: Monthly calendar with events
- **Drag-and-Drop**: Move events to different days/times
- **Click-to-Edit**: Click any event to open edit page
- **Color Coding**: 7 distinct colors for better visibility
- **Automatic Saving**: Database updates on drag-and-drop

#### Table View
- Employee name with link to timesheet
- Start and end datetime display
- Calculated hours worked
- Work summary notes
- Sortable and filterable

#### Create/Edit Timesheet
- Employee selection dropdown
- DateTime pickers for start/end
- Validation: end time must be after start time
- Optional work summary text area
- Navigation to related pages

### 3. Authentication System

#### User Registration
- Email validation (unique constraint)
- Password hashing with SHA-256
- Full name requirement
- Automatic login after registration

#### Login
- Email/password authentication
- Session cookie (7-day expiration)
- Redirect to employees page on success
- Error messages for invalid credentials

#### Session Management
- HttpOnly cookies for security
- SameSite=Lax for CSRF protection
- Automatic session verification on all routes
- User info stored in session

### 4. File Upload System

#### Photo Upload
- Stored in `public/uploads/photos/`
- Unique filename: `employee_{id}_{timestamp}.{ext}`
- Automatic old photo deletion on update
- Display in list view and edit form
- Fallback avatar for missing photos

#### Document Upload
- Multiple files support
- Stored in `public/uploads/documents/`
- Same naming convention as photos
- Downloadable links in edit form
- Accumulative (not replaced on update)

## 🔌 API Endpoints

### Authentication
- `POST /login` - Authenticate user
- `POST /register` - Create new user account
- `POST /logout` - Terminate session

### Employees
- `GET /employees` - List all employees (with pagination, search, filter)
- `GET /employees/new` - New employee form
- `POST /employees/new` - Create employee
- `GET /employees/:id` - Edit employee form
- `POST /employees/:id` - Update employee

### Timesheets
- `GET /timesheets` - Calendar/table view (with search, filter)
- `GET /timesheets/new` - New timesheet form
- `POST /timesheets/new` - Create timesheet
- `GET /timesheets/:id` - Edit timesheet form
- `POST /timesheets/:id` - Update timesheet
- `PATCH /api/timesheets/:id` - Update timesheet dates (drag-and-drop)

## 🗄 Database Schema

### Users Table
```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    full_name TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Employees Table
```sql
CREATE TABLE employees (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone_number TEXT,
    date_of_birth DATE NOT NULL,
    job_title TEXT NOT NULL,
    department TEXT NOT NULL,
    salary REAL NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE,
    photo_path TEXT,
    documents TEXT
);
```

### Timesheets Table
```sql
CREATE TABLE timesheets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    employee_id INTEGER NOT NULL,
    start_time DATETIME NOT NULL,
    end_time DATETIME NOT NULL,
    summary TEXT,
    FOREIGN KEY (employee_id) REFERENCES employees(id)
);
```

## 🔐 Authentication

### Password Security
- Passwords hashed using SHA-256
- In production, consider using bcrypt for stronger security

### Session Management
- Cookie-based sessions
- Base64-encoded user data
- 7-day expiration
- HttpOnly flag prevents XSS attacks
- SameSite=Lax prevents CSRF attacks

### Protected Routes
All application routes require authentication except:
- `/login`
- `/register`

## 📸 Screenshots

### Login Page
- Clean login form with credentials display
- Link to registration page
- Error message display

### Employee List
- Searchable, sortable table
- Photo avatars
- Department filter
- Pagination controls

### Employee Form
- Grid layout (2 columns)
- File upload inputs
- Validation indicators
- Navigation buttons

### Calendar View
- Interactive Schedule-X calendar
- Drag-and-drop events
- Color-coded timesheets
- View toggles

### Table View
- Detailed timesheet list
- Calculated hours
- Search and filter
- Quick edit access

## 💻 Development

### Available Scripts

```bash
# Development
npm run dev              # Start dev server (port 5173)
npm run typecheck        # Type check without building

# Database
npm run setup_db         # Create database tables
npm run seed            # Populate with sample data

# Production
npm run build           # Build for production
npm run start           # Start production server
```

### Code Style

- **TypeScript**: Strict mode enabled
- **React**: Functional components with hooks
- **Formatting**: Consistent indentation and semicolons
- **Imports**: Organized with aliases (`~/`)

### Best Practices

1. **Type Safety**: Use TypeScript interfaces
2. **Error Handling**: Try-catch blocks for async operations
3. **Validation**: Both client and server-side
4. **Security**: Protected routes and secure sessions
5. **Performance**: Optimized builds with Vite

## 🚢 Deployment

### Build for Production

```bash
npm run build
```

This creates optimized bundles in the `build/` directory.

### Environment Variables

Create a `.env` file (not included in repo):

```env
NODE_ENV=production
DATABASE_PATH=./app/db/db.sqlite
SESSION_SECRET=your-secret-key-here
```

### Recommended Hosting

- **Vercel**: Easy React Router deployment
- **Railway**: Good for apps with SQLite
- **Fly.io**: Full-stack app hosting
- **Render**: Free tier available

### Database Considerations

- SQLite is suitable for small-to-medium deployments
- For production scale, consider PostgreSQL or MySQL
- Ensure `public/uploads/` is persistent (use cloud storage for production)

## 📦 Dependencies

### Core
- `react` & `react-dom` - ^19.0.0
- `react-router` - ^7.1.5
- `@react-router/node` - ^7.1.5
- `@react-router/serve` - ^7.1.5

### Database
- `sqlite3` - ^5.1.7
- `sqlite` - ^5.1.1

### Calendar
- `@schedule-x/react` - Latest
- `@schedule-x/calendar` - Latest
- `@schedule-x/events-service` - Latest
- `@schedule-x/drag-and-drop` - Latest
- `temporal-polyfill` - Latest

### Development
- `typescript` - ^5.7.3
- `vite` - ^5.4.11
- `@react-router/dev` - ^7.1.5

## 🎯 Requirements Checklist

### Core Requirements (13/13) ✅

1. ✅ Personal fields (name, email, phone, DOB)
2. ✅ Professional fields (job title, dept, salary, dates)
3. ✅ Field validation (required, patterns, compliance)
4. ✅ Navigation buttons on forms
5. ✅ Links to single employee view
6. ✅ Employee table with 5 columns
7. ✅ Navigation to new employee and timesheets
8. ✅ Start and end time fields
9. ✅ Employee dropdown in timesheet form
10. ✅ Navigation buttons in timesheet forms
11. ✅ Calendar view using Schedule-X
12. ✅ Table view for timesheets
13. ✅ Toggle between calendar and table views

### Bonus Features (12/12) ✅

1. ✅ Employee photo upload and storage
2. ✅ Document storage (CV, ID, etc.)
3. ✅ Compliance validation (age 18+, salary $30k+)
4. ✅ Additional relevant fields
5. ✅ Search bar for employees
6. ✅ Sorting by multiple columns
7. ✅ Filtering by department
8. ✅ Pagination
9. ✅ Time validation (end > start)
10. ✅ Summary field for timesheets
11. ✅ Search bar for timesheets
12. ✅ Filter timesheets by employee

### Extra Features ✨

- ✅ Authentication system
- ✅ User registration
- ✅ Sidebar navigation
- ✅ Drag-and-drop calendar
- ✅ Click-to-edit events
- ✅ Automatic database updates
- ✅ Professional styling
- ✅ Responsive design

## 🤝 Contributing

This is a challenge submission project. If you'd like to suggest improvements:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is part of a technical challenge submission.

## 👤 Author

**Silent-bat**
- GitHub: [@Silent-bat](https://github.com/Silent-bat)
- Repository: [emschallenge](https://github.com/Silent-bat/emschallenge)

## 🙏 Acknowledgments

- React Router team for the excellent framework
- Schedule-X for the calendar component
- EMS Challenge organizers for the opportunity

---

**Built with ❤️ using React Router 7**
