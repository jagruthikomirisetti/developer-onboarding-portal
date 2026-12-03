import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

type Task = { id: number; title: string; detail: string; category: string; done: boolean };
const tasks: Task[] = [
  { id: 1, title: "Complete your profile", detail: "Add your role, team and contact details.", category: "Getting started", done: true },
  { id: 2, title: "Review company policies", detail: "Read the employee handbook and key policies.", category: "Essentials", done: true },
  { id: 3, title: "Set up development tools", detail: "Install VS Code, Git and required extensions.", category: "Technical setup", done: false },
  { id: 4, title: "Configure access", detail: "Verify email, VPN and project repository access.", category: "Technical setup", done: false },
  { id: 5, title: "Meet your buddy", detail: "Schedule an introductory conversation with your buddy.", category: "People", done: false },
  { id: 6, title: "Complete first learning module", detail: "Start the engineering onboarding learning path.", category: "Learning", done: false }
];

app.get("/api/health", (_req, res) => res.json({ status: "ok", message: "Developer Onboarding Portal API is running" }));
app.get("/api/profile", (_req, res) => res.json({ name: "Alex Morgan", role: "Graduate Software Engineer", team: "Platform Engineering", startDate: "01 Dec 2026", manager: "Jordan Lee" }));
app.get("/api/tasks", (_req, res) => res.json(tasks));
app.patch("/api/tasks/:id", (req, res) => {
  const task = tasks.find(item => item.id === Number(req.params.id));
  if (!task) return res.status(404).json({ message: "Task not found" });
  task.done = Boolean(req.body.done);
  return res.json(task);
});
app.get("/api/learning", (_req, res) => res.json([
  { id: 1, title: "Welcome to the engineering team", duration: "15 min", level: "Beginner", status: "Completed" },
  { id: 2, title: "Development environment setup", duration: "30 min", level: "Beginner", status: "In progress" },
  { id: 3, title: "Git workflow and code reviews", duration: "45 min", level: "Beginner", status: "Up next" }
]));
app.get("/",(_req, res) => {
  res.send("Welcome to Developer Onboarding Portal Backend!");
});
app.listen(PORT, () => console.log(`API listening at http://localhost:${PORT}`));
