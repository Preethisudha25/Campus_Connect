const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Initialize SQLite Database
const dbPath = path.join(__dirname, "campusconnect.db");
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) console.error("Database connection error:", err.message);
  else console.log("Connected to SQLite database at", dbPath);
});

// Create Tables & Seed Initial Data
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    password TEXT,
    role TEXT,
    name TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    department TEXT,
    year TEXT,
    cgpa REAL,
    status TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS training (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    category TEXT,
    duration TEXT,
    trainer TEXT,
    progress INTEGER,
    description TEXT,
    image TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    company TEXT,
    role TEXT,
    type TEXT,
    salary TEXT,
    location TEXT,
    eligibility TEXT,
    logo TEXT,
    color TEXT,
    deadline TEXT,
    description TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student TEXT,
    company TEXT,
    role TEXT,
    date TEXT,
    status TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS attendance (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student TEXT,
    training TEXT,
    date TEXT,
    status TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS assessments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student TEXT,
    name TEXT,
    score INTEGER
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS interviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student TEXT,
    company TEXT,
    role TEXT,
    date TEXT,
    status TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS companies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    industry TEXT,
    roles INTEGER,
    logo TEXT,
    color TEXT
  )`);

  // Seed default users if empty
  db.get("SELECT COUNT(*) AS count FROM users", (err, row) => {
    if (row && row.count === 0) {
      const insertUser = db.prepare("INSERT INTO users VALUES (?, ?, ?, ?)");
      insertUser.run("STU001", "student123", "student", "Magdelin Stefey");
      insertUser.run("COORD001", "coord123", "coordinator", "Placement Coordinator");
      insertUser.run("TRAIN001", "trainer123", "trainer", "Trainer");
      insertUser.finalize();
    }
  });

  // Seed sample data if empty
  db.get("SELECT COUNT(*) AS count FROM jobs", (err, row) => {
    if (row && row.count === 0) {
      db.run(`INSERT INTO jobs (company, role, type, salary, location, eligibility, logo, color, deadline, description) VALUES
        ('Tata Consultancy Services', 'Graduate Trainee', 'Full-time', '₹3.5–4.5 LPA', 'Chennai', 'B.E / B.Tech / BCA', '🔷', '#e9edff', '2026-11-15', 'Start your career with technology and business projects.'),
        ('Infosys', 'Systems Engineer', 'Full-time', '₹3.6–5 LPA', 'Chennai / Bengaluru', 'Relevant degree; coding skills', '🔶', '#fff0dd', '2026-11-20', 'Work on software development, testing, and digital solutions.'),
        ('Zoho', 'Software Developer Intern', 'Internship', '₹15,000/month', 'Chennai', 'Programming fundamentals', '🟠', '#fff0e7', '2026-11-10', 'Build software products and strengthen your development skills.'),
        ('Accenture', 'Associate Software Engineer', 'Full-time', '₹4–6 LPA', 'Multiple locations', 'Graduating students', '🟣', '#f0eaff', '2026-11-25', 'Collaborate with teams on technology and business solutions.'),
        ('Freshworks', 'Product Support Intern', 'Internship', '₹18,000/month', 'Chennai', 'Good communication skills', '🟢', '#e3f8ed', '2026-11-18', 'Help customers and learn modern software support practices.'),
        ('HCLTech', 'Graduate Engineer Trainee', 'Full-time', '₹3.5–4.5 LPA', 'Chennai', 'B.E / B.Tech', '🔵', '#e5f2ff', '2026-12-01', 'Develop your technical skills through enterprise projects.')`);

      db.run(`INSERT INTO students (name, email, department, year, cgpa, status) VALUES
        ('Aarav Kumar', 'aarav@example.com', 'CSE', 'Final Year', 8.7, 'Eligible'),
        ('Diya Sharma', 'diya@example.com', 'IT', 'Final Year', 9.1, 'Placed'),
        ('Rohan Raj', 'rohan@example.com', 'ECE', 'Final Year', 8.2, 'Eligible'),
        ('Ananya Devi', 'ananya@example.com', 'CSE', 'Third Year', 8.9, 'Training'),
        ('Vikram S', 'vikram@example.com', 'IT', 'Final Year', 7.8, 'Eligible'),
        ('Magdelin Stefey', 'magdelin@example.com', 'CSE', 'Final Year', 8.9, 'Eligible')`);

      db.run(`INSERT INTO training (title, category, duration, trainer, progress, description, image) VALUES
        ('Full Stack Web Development', 'Technical', '6 weeks', 'Arun Kumar', 75, 'Learn HTML, CSS, JavaScript, and modern web development.', 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80'),
        ('Communication & Leadership', 'Soft Skills', '3 weeks', 'Priya Sharma', 60, 'Build confidence, teamwork, presentation, and communication skills.', 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=700&q=80'),
        ('Aptitude & Interview Prep', 'Career Prep', '4 weeks', 'Karthik Raj', 85, 'Practice aptitude tests, resume writing, and mock interviews.', 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=700&q=80'),
        ('Python & Data Analytics', 'Technical', '5 weeks', 'Meena Ravi', 45, 'Explore Python programming, data analysis, and visualization.', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=80'),
        ('Resume & Career Workshop', 'Career Prep', '2 weeks', 'Placement Cell', 30, 'Create a strong resume and prepare for employer conversations.', 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=700&q=80')`);

      db.run(`INSERT INTO applications (student, company, role, date, status) VALUES
        ('Magdelin Stefey', 'Infosys', 'Systems Engineer', '2026-10-21', 'Under Review'),
        ('Magdelin Stefey', 'Zoho', 'Software Developer Intern', '2026-10-24', 'Shortlisted')`);

      db.run(`INSERT INTO attendance (student, training, date, status) VALUES
        ('Aarav Kumar', 'Web Development', '2026-10-22', 'Present'),
        ('Diya Sharma', 'Aptitude Training', '2026-10-22', 'Present'),
        ('Rohan Raj', 'Python Analytics', '2026-10-23', 'Absent'),
        ('Ananya Devi', 'Communication Skills', '2026-10-23', 'Present'),
        ('Vikram S', 'Web Development', '2026-10-24', 'Present'),
        ('Magdelin Stefey', 'Full Stack Web Development', '2026-10-24', 'Present')`);

      db.run(`INSERT INTO assessments (student, name, score) VALUES
        ('Aarav Kumar', 'Web Development Quiz', 88),
        ('Diya Sharma', 'Aptitude Assessment', 94),
        ('Rohan Raj', 'Python Basics', 72),
        ('Ananya Devi', 'Communication Skills', 91),
        ('Vikram S', 'Coding Challenge', 78),
        ('Magdelin Stefey', 'Web Development Fundamentals', 86)`);

      db.run(`INSERT INTO interviews (student, company, role, date, status) VALUES
        ('Diya Sharma', 'Infosys', 'Systems Engineer', '2026-11-03T10:00', 'Scheduled'),
        ('Aarav Kumar', 'Tata Consultancy Services', 'Graduate Trainee', '2026-11-05T14:00', 'Scheduled'),
        ('Magdelin Stefey', 'Zoho', 'Software Developer Intern', '2026-11-10T11:00', 'Scheduled')`);

      db.run(`INSERT INTO companies (name, industry, roles, logo, color) VALUES
        ('Tata Consultancy Services', 'IT Services', 4, '🔷', '#e9edff'),
        ('Infosys', 'Technology', 3, '🔶', '#fff0dd'),
        ('Zoho', 'Software Products', 2, '🟠', '#fff0e7'),
        ('Accenture', 'Consulting & Technology', 5, '🟣', '#f0eaff'),
        ('Freshworks', 'SaaS Products', 2, '🟢', '#e3f8ed'),
        ('HCLTech', 'IT Services', 4, '🔵', '#e5f2ff')`);
    }
  });
});

// ---------------- API ENDPOINTS ----------------

// 1. Role-based Authentication
app.post("/api/login", (req, res) => {
  const { id, password, role } = req.body;
  db.get(
    "SELECT id, role, name FROM users WHERE id = ? AND password = ? AND role = ?",
    [id, password, role],
    (err, user) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!user) return res.status(401).json({ error: "Invalid credentials for selected role" });
      res.json({ success: true, user });
    }
  );
});

// 2. Fetch All Portal Data
app.get("/api/portal-data", (req, res) => {
  const tables = ["training", "jobs", "students", "companies", "attendance", "assessments", "applications", "interviews"];
  const result = {};
  let completed = 0;

  tables.forEach((table) => {
    db.all(`SELECT * FROM ${table}`, (err, rows) => {
      result[table] = rows || [];
      completed++;
      if (completed === tables.length) res.json(result);
    });
  });
});

// 3. Apply for a Job (Saves to SQLite)
app.post("/api/applications", (req, res) => {
  const { student, company, role, date, status } = req.body;
  db.run(
    "INSERT INTO applications (student, company, role, date, status) VALUES (?, ?, ?, ?, ?)",
    [student, company, role, date, status || "Under Review"],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, student, company, role, date, status: status || "Under Review" });
    }
  );
});

// 4. Update Application Status
app.patch("/api/applications/:id", (req, res) => {
  const { status } = req.body;
  db.run("UPDATE applications SET status = ? WHERE id = ?", [status, req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ updated: this.changes });
  });
});

// 5. Update Attendance Status
app.patch("/api/attendance/:id", (req, res) => {
  const { status } = req.body;
  db.run("UPDATE attendance SET status = ? WHERE id = ?", [status, req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ updated: this.changes });
  });
});

// 6. Update Assessment Score
app.patch("/api/assessments/:id", (req, res) => {
  const { score } = req.body;
  db.run("UPDATE assessments SET score = ? WHERE id = ?", [score, req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ updated: this.changes });
  });
});

// 7. Add Record (Jobs, Students, Training, etc.)
app.post("/api/:table", (req, res) => {
  const allowedTables = ["training", "jobs", "students", "companies", "attendance", "assessments", "interviews"];
  const table = req.params.table;
  if (!allowedTables.includes(table)) return res.status(400).json({ error: "Invalid table" });

  const keys = Object.keys(req.body);
  const values = Object.values(req.body);
  const placeholders = keys.map(() => "?").join(", ");

  db.run(`INSERT INTO ${table} (${keys.join(", ")}) VALUES (${placeholders})`, values, function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, ...req.body });
  });
});

// 8. Database Inspector Endpoint (Shows live SQLite tables & row counts)
app.get("/api/database-inspector", (req, res) => {
  const tables = ["users", "students", "training", "jobs", "applications", "attendance", "assessments", "interviews", "companies"];
  const schemaData = {};
  let done = 0;

  tables.forEach((table) => {
    db.all(`SELECT * FROM ${table}`, (err, rows) => {
      schemaData[table] = rows || [];
      done++;
      if (done === tables.length) {
        res.json({
          engine: "SQLite 3 (Persistent Relational DB)",
          file: "campusconnect.db",
          timestamp: new Date().toISOString(),
          tables: schemaData
        });
      }
    });
  });
});

app.listen(PORT, () => console.log(`CampusConnect Backend running on http://localhost:${PORT}`));
