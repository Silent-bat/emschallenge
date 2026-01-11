import sqlite3 from 'sqlite3';
import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbConfigPath = path.join(__dirname, '../database.yaml');
const dbConfig = yaml.load(fs.readFileSync(dbConfigPath, 'utf8'));

const {
  'sqlite_path': sqlitePath,
} = dbConfig;

const db = new sqlite3.Database(sqlitePath);

// Create a default user for testing
const users = [
  {
    email: 'admin@company.com',
    password: '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918', // "admin" hashed with SHA-256
    full_name: 'Admin User'
  }
];

const employees = [
  {
    full_name: 'John Doe',
    email: 'john.doe@company.com',
    phone_number: '+1-555-0101',
    date_of_birth: '1990-05-15',
    job_title: 'Senior Software Engineer',
    department: 'Engineering',
    salary: 95000,
    start_date: '2020-01-15',
    end_date: null
  },
  {
    full_name: 'Jane Smith',
    email: 'jane.smith@company.com',
    phone_number: '+1-555-0102',
    date_of_birth: '1988-08-22',
    job_title: 'Product Manager',
    department: 'Product',
    salary: 105000,
    start_date: '2019-03-10',
    end_date: null
  },
  {
    full_name: 'Alice Johnson',
    email: 'alice.johnson@company.com',
    phone_number: '+1-555-0103',
    date_of_birth: '1992-11-30',
    job_title: 'UX Designer',
    department: 'Design',
    salary: 85000,
    start_date: '2021-06-01',
    end_date: null
  },
  {
    full_name: 'Bob Wilson',
    email: 'bob.wilson@company.com',
    phone_number: '+1-555-0104',
    date_of_birth: '1985-03-18',
    job_title: 'Engineering Manager',
    department: 'Engineering',
    salary: 125000,
    start_date: '2018-09-01',
    end_date: null
  },
  {
    full_name: 'Carol Martinez',
    email: 'carol.martinez@company.com',
    phone_number: '+1-555-0105',
    date_of_birth: '1995-07-25',
    job_title: 'Junior Developer',
    department: 'Engineering',
    salary: 70000,
    start_date: '2023-02-15',
    end_date: null
  },
];

const timesheets = [
  {
    employee_id: 1,
    start_time: '2026-01-06 08:00:00',
    end_time: '2026-01-06 17:00:00',
    summary: 'Implemented new authentication feature'
  },
  {
    employee_id: 1,
    start_time: '2026-01-07 08:00:00',
    end_time: '2026-01-07 16:30:00',
    summary: 'Code review and bug fixes'
  },
  {
    employee_id: 2,
    start_time: '2026-01-06 09:00:00',
    end_time: '2026-01-06 18:00:00',
    summary: 'Product roadmap planning'
  },
  {
    employee_id: 2,
    start_time: '2026-01-08 10:00:00',
    end_time: '2026-01-08 15:00:00',
    summary: 'Stakeholder meetings'
  },
  {
    employee_id: 3,
    start_time: '2026-01-07 09:00:00',
    end_time: '2026-01-07 17:00:00',
    summary: 'Design mockups for mobile app'
  },
  {
    employee_id: 4,
    start_time: '2026-01-06 08:30:00',
    end_time: '2026-01-06 17:30:00',
    summary: 'Team sprint planning and 1-on-1s'
  },
  {
    employee_id: 5,
    start_time: '2026-01-08 08:00:00',
    end_time: '2026-01-08 16:00:00',
    summary: 'Learning React and working on onboarding tasks'
  },
];


const insertData = (table, data) => {
  const columns = Object.keys(data[0]).join(', ');
  const placeholders = Object.keys(data[0]).map(() => '?').join(', ');

  const insertStmt = db.prepare(`INSERT INTO ${table} (${columns}) VALUES (${placeholders})`);

  data.forEach(row => {
    insertStmt.run(Object.values(row));
  });

  insertStmt.finalize();
};

db.serialize(() => {
  insertData('users', users);
  insertData('employees', employees);
  insertData('timesheets', timesheets);
});

db.close(err => {
  if (err) {
    console.error(err.message);
  } else {
    console.log('Database seeded successfully.');
  }
});

