const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

const fs = require("fs");
const path = require("path");

const USERS_FILE = path.join(__dirname, "users.json");

// Middlewares
app.use(cors());
app.use(express.json());

const companies = require("./data/companiesData");

// ----- ROUTES -----

// GET company by id
app.get("/api/companies/:id", (req, res) => {
  const companyId = req.params.id;
  const companyData = companies[companyId];
  if (!companyData) {
    return res.status(404).json({ message: "Company not found" });
  }
  const total = companyData.questions.length;
  const solved = companyData.questions.filter(q => q.solved).length;
  const mastery = total === 0 ? 0 : Math.round((solved / total) * 100);
  const currentTopic = {
    name: "All Questions",
    description: "Solve problems to increase mastery",
    solved,
    total,
    progress: mastery
  };
  res.json({
    ...companyData,
    company: {
      ...companyData.company,
      totalQuestions: total,
      totalSolved: solved,
      mastery
    },
    currentTopic
  });
});

// signup
app.post("/api/signup", (req, res) => {
  console.log("Signup request:", req.body);
  const { name, email, password } = req.body;
  let users = [];
  try {
    users = JSON.parse(fs.readFileSync(USERS_FILE));
  } catch (err) {
    users = [];
  }
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
  }
  const newUser = {
    id: Date.now(),
    name,
    email,
    password
  };
  users.push(newUser);
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  res.json({
    message: "Signup successful",
    user: { id: newUser.id, name, email }
  });
});


// login 
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  let users = [];
  try {
    users = JSON.parse(fs.readFileSync(USERS_FILE));
  } catch (err) {
    users = [];
  }
  const user = users.find(
    u => u.email === email && u.password === password
  );
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }
  res.json({
    message: "Login successful",
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    }
  });
});

// change password
app.post("/api/change-password", (req, res) => {
  const { email, currentPassword, newPassword } = req.body;
  let users = [];
  try {
    users = JSON.parse(fs.readFileSync(USERS_FILE));
  } catch (err) {
    users = [];
  }
  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  if (user.password !== currentPassword) {
    return res.status(400).json({ message: "Current password incorrect" });
  }
  user.password = newPassword;
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  res.json({ message: "Password updated successfully" });
});

// delete account
app.delete("/api/delete-account", (req, res) => {
  const { email } = req.body;
  let users = [];
  try {
    users = JSON.parse(fs.readFileSync(USERS_FILE));
  } catch (err) {
    users = [];
  }
  const updatedUsers = users.filter(u => u.email !== email);
  fs.writeFileSync(USERS_FILE, JSON.stringify(updatedUsers, null, 2));
  res.json({ message: "Account deleted successfully" });
});

// update profile
app.post("/api/update-profile", (req, res) => {
  const { email, name, newEmail } = req.body;
  let users = [];
  try {
    users = JSON.parse(fs.readFileSync(USERS_FILE));
  } catch {
    users = [];
  }
  
  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  user.name = name;
  user.email = newEmail;
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  res.json({
    message: "Profile updated",
    user
  });
});

// POST progress
app.post("/api/progress", (req, res) => {
  try {
    const { companyId, questionId } = req.body;
    const companyData = companies[companyId];
    const question = companyData.questions.find(q => q.id === questionId);
    if (!question) {
      return res.status(404).json({ message: "Question not found" });
    }
    if (!question.solved) {
      question.solved = true;
      companyData.company.points += 50; 
    }
    // ---- PHASE LOGIC ----
    companyData.phases.forEach((phase, index) => {
      const phaseQuestions = companyData.questions.filter(q => q.phaseId === phase.id);

      if (phaseQuestions.length === 0) return;

      const solvedCount = phaseQuestions.filter(q => q.solved).length;

      if (solvedCount === phaseQuestions.length) {
        phase.status = "COMPLETED";

        if (companyData.phases[index + 1] &&
            companyData.phases[index + 1].status === "LOCKED") {
          companyData.phases[index + 1].status = "IN_PROGRESS";
        }
      }
    });

    // ---- DERIVED VALUES ----
    const total = companyData.questions.length;
    const solved = companyData.questions.filter(q => q.solved).length;
    const mastery = total === 0 ? 0 : Math.round((solved / total) * 100);
    if (mastery === 100) {
      companyData.company.points += 200; // ⭐ completion bonus
    }

    const currentTopic = {
      name: "All Questions",
      description: "Solve problems to increase mastery",
      solved,
      total,
      progress: mastery
    };

    res.json({
      ...companyData,
      company: {
        ...companyData.company,
        totalQuestions: total,
        totalSolved: solved,
        mastery
      },
      currentTopic
    });

  } catch (error) {
    console.error("POST /progress error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// GET all companies progress
app.get("/api/companies-progress", (req, res) => {

  const progressData = {};

  Object.keys(companies).forEach(companyId => {

    const companyData = companies[companyId];

    const total = companyData.questions.length;
    const solved = companyData.questions.filter(q => q.solved).length;

    const mastery = total === 0 ? 0 : Math.round((solved / total) * 100);

    progressData[companyId] = mastery;

  });

  res.json(progressData);

});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});