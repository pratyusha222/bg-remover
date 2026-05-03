const express = require("express");
const cors = require("cors");
const path = require("path");
const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const cookieSession = require("cookie-session");
const multer = require("multer");
const fs = require("fs");
const { exec, execSync, spawn } = require("child_process");
const readline = require('readline');

const app = express();
const PORT = 5000;

// ── Middleware ──────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.static(path.join(__dirname)));

// ── Upload Configuration ───────────────────────────────────────────────────
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
const upload = multer({ dest: uploadDir });

// ── Health Check & Test Routes (As requested) ──────────────────────────────
app.get("/", (req, res) => {
  res.send("Server is running ✅");
});

app.get("/test", (req, res) => {
  res.json({ message: "API working 🚀" });
});

// ── Google OAuth & Sessions ────────────────────────────────────────────────
app.use(cookieSession({
  name: "gs_session",
  keys: ["graphicstudio_secret_key_change_me"],   // ⚠️ change in production
  maxAge: 24 * 60 * 60 * 1000                      // 24 hours
}));

app.use(passport.initialize());
app.use(passport.session());

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));

passport.use(new GoogleStrategy(
  {
    clientID: process.env.GOOGLE_CLIENT_ID || "YOUR_GOOGLE_CLIENT_ID",
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || "YOUR_GOOGLE_CLIENT_SECRET",
    callbackURL: "/auth/google/callback"
  },
  (accessToken, refreshToken, profile, done) => done(null, profile)
));

// ── Auth Routes ─────────────────────────────────────────────────────────────
app.get("/auth/google", passport.authenticate("google", { scope: ["profile", "email"] }));

app.get("/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/login.html?error=auth_failed" }),
  (req, res) => res.redirect("/graphic-template.html")
);

app.get("/auth/user", (req, res) => {
  if (req.user) {
    res.json({
      loggedIn: true,
      name: req.user.displayName,
      email: req.user.emails?.[0]?.value,
      photo: req.user.photos?.[0]?.value,
      id: req.user.id
    });
  } else {
    res.json({ loggedIn: false });
  }
});

app.get("/auth/logout", (req, res) => {
  req.session = null;
  res.redirect("/login.html");
});

// ── Main Background Removal Route ───────────────────────────────────────────
app.post("/remove-bg", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image uploaded" });
    }

    const inputPath = path.resolve(req.file.path);
    const scriptPath = path.resolve(path.join(__dirname, "remove_bg.py"));
    const outputPath = path.resolve(path.join(__dirname, "uploads", `removed_${req.file.filename}.png`));

    console.log(`📸 Processing background removal for: ${req.file.originalname}`);

    // If a persistent worker is available, use it to avoid starting Python per request.
    if (workerAvailable) {
      try {
        await sendJobToWorker(inputPath, outputPath);
      } catch (err) {
        console.error('Worker error:', err);
        if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath);
        return res.status(500).json({ error: 'Background removal failed', details: String(err) });
      }

      if (fs.existsSync(outputPath)) {
        return res.sendFile(outputPath, () => {
          if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath);
          if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath);
          console.log('✅ Background removed and files cleaned up. (worker)');
        });
      } else {
        if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath);
        return res.status(500).json({ error: 'Output file not found (worker)' });
      }
    }

    // Fallback: execute python in CLI mode per request (slower)
    function findPythonCmd() {
      const candidates = [process.env.PYTHON, 'python', 'python3', 'py'];
      for (const c of candidates) {
        if (!c) continue;
        try {
          execSync(`${c} --version`, { stdio: 'ignore' });
          return c;
        } catch (e) {
          // try next
        }
      }
      return null;
    }

    const pythonCmd = findPythonCmd();
    if (!pythonCmd) {
      if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath);
      return res.status(500).json({ error: "Python interpreter not found on server" });
    }

    const cmd = `"${pythonCmd}" "${scriptPath}" "${inputPath}" "${outputPath}"`;

    exec(cmd, (err, stdout, stderr) => {
      if (err) {
        console.error("Python Error:", err);
        if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath);
        return res.status(500).json({ 
          error: "Background removal failed", 
          details: stderr || err.message 
        });
      }

      if (fs.existsSync(outputPath)) {
        // Send the processed image file back to the client
        res.sendFile(outputPath, () => {
          // Cleanup temporary files after sending
          if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath);
          if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath);
          console.log("✅ Background removed and files cleaned up.");
        });
      } else {
        if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath);
        res.status(500).json({ error: "Output file not found" });
      }
    });
  } catch (err) {
    console.error("Server Error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// --------------------
// Persistent Python worker setup
// --------------------
let worker = null;
let workerAvailable = false;
const pendingJobs = new Map();
let workerRestartAttempts = 0;
const WORKER_MAX_RESTARTS = 10;
const WORKER_BASE_DELAY_MS = 1000; // 1s base, exponential backoff

function findPythonCmd() {
  const candidates = [process.env.PYTHON, 'python', 'python3', 'py'];
  for (const c of candidates) {
    if (!c) continue;
    try {
      execSync(`${c} --version`, { stdio: 'ignore' });
      return c;
    } catch (e) {
      // try next
    }
  }
  return null;
}

function startWorker() {
  // spawn worker with restart/backoff
  const pythonCmd = findPythonCmd();
  if (!pythonCmd) {
    console.warn('No Python interpreter found; worker disabled');
    workerAvailable = false;
    return;
  }

  const scriptPath = path.resolve(path.join(__dirname, 'remove_bg.py'));

  function spawnWorker() {
    worker = spawn(pythonCmd, [scriptPath, '--worker'], { stdio: ['pipe', 'pipe', 'pipe'] });

    const rl = readline.createInterface({ input: worker.stdout });
    rl.on('line', (line) => {
      try {
        const msg = JSON.parse(line);
        const id = msg.id;
        if (pendingJobs.has(id)) {
          const { resolve, reject, timeout } = pendingJobs.get(id);
          clearTimeout(timeout);
          pendingJobs.delete(id);
          if (msg.status === 'ok') resolve(msg.message);
          else reject(new Error(msg.message || 'worker error'));
        }
      } catch (e) {
        console.error('Failed to parse worker message:', e, line);
      }
    });

    worker.stderr.on('data', (d) => console.error('worker stderr:', d.toString()));

    worker.on('exit', (code, sig) => {
      console.warn('Python worker exited', code, sig);
      workerAvailable = false;
      // reject all pending jobs
      for (const [id, v] of pendingJobs.entries()) {
        clearTimeout(v.timeout);
        v.reject(new Error('worker exited'));
        pendingJobs.delete(id);
      }

      // schedule restart with exponential backoff
      if (workerRestartAttempts < WORKER_MAX_RESTARTS) {
        const delay = WORKER_BASE_DELAY_MS * Math.pow(2, workerRestartAttempts);
        console.log(`Restarting worker in ${delay}ms (attempt ${workerRestartAttempts + 1})`);
        workerRestartAttempts += 1;
        setTimeout(() => {
          spawnWorker();
        }, delay);
      } else {
        console.error('Worker reached max restart attempts; not restarting');
      }
    });

    workerAvailable = true;
    workerRestartAttempts = 0;
    console.log('Persistent Python worker started');
  }

  spawnWorker();
}

function sendJobToWorker(inputPath, outputPath, timeoutMs = 60000) {
  if (!workerAvailable || !worker) return Promise.reject(new Error('worker not available'));
  const id = `${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
  const payload = JSON.stringify({ id, input: inputPath, output: outputPath });
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      pendingJobs.delete(id);
      reject(new Error('worker timeout'));
    }, timeoutMs);
    pendingJobs.set(id, { resolve, reject, timeout });
    try {
      worker.stdin.write(payload + '\n');
    } catch (e) {
      clearTimeout(timeout);
      pendingJobs.delete(id);
      reject(e);
    }
  });
}

// ── Start Server ───────────────────────────────────────────────────────────
// Global crash handlers
process.on("uncaughtException", (err) => {
  console.log("Crash handled:", err);
});

process.on("unhandledRejection", (err) => {
  console.log("Promise error:", err);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on http://127.0.0.1:${PORT}`);
  console.log(`📡 Bound to 0.0.0.0 for external access`);
});

// start persistent worker when server starts
try {
  startWorker();
} catch (e) {
  console.error('Failed to start worker:', e);
}
