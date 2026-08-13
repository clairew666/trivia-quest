const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const root = __dirname;
const isVercel = Boolean(process.env.VERCEL);
const dataDir = isVercel ? path.join("/tmp", "trivia-quest-data") : path.join(root, "data");
const dbPath = path.join(dataDir, "users.json");
const port = Number(process.env.PORT || 4183);

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".json": "application/json; charset=utf-8"
};

function ensureDb() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(dbPath)) fs.writeFileSync(dbPath, JSON.stringify({ users: {} }, null, 2));
}

function readDb() {
  ensureDb();
  const db = JSON.parse(fs.readFileSync(dbPath, "utf8"));
  db.users = db.users || {};
  db.sharedLists = db.sharedLists || {};
  return db;
}

function writeDb(db) {
  ensureDb();
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
}

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return { salt, hash };
}

function verifyPassword(password, user) {
  const attempt = hashPassword(password, user.salt).hash;
  return crypto.timingSafeEqual(Buffer.from(attempt, "hex"), Buffer.from(user.passwordHash, "hex"));
}

function safeUsername(username) {
  return String(username || "").trim().slice(0, 40);
}

function shareCode() {
  return String(crypto.randomInt(1_000_000_000, 10_000_000_000));
}

function cleanSharedListPayload(payload = {}) {
  const customFacts = Array.isArray(payload.customFacts) ? payload.customFacts.map((item) => ({
    fact: String(item.fact || "").slice(0, 240),
    question: String(item.question || "").slice(0, 180),
    answer: String(item.answer || "").slice(0, 80),
    distractors: (Array.isArray(item.distractors) ? item.distractors : []).map((value) => String(value || "").slice(0, 80)).slice(0, 3),
    explanation: String(item.explanation || item.fact || "").slice(0, 240),
    difficulty: String(item.difficulty || "Medium").slice(0, 20)
  })).filter((item) => item.fact && item.question && item.answer && item.distractors.length >= 3) : [];
  return {
    type: "trivia-quest-list",
    version: 2,
    name: String(payload.name || "Shared Trivia List").slice(0, 80),
    visibility: "public",
    customFacts
  };
}

function publicListPayloadFromCustomList(list = {}) {
  return cleanSharedListPayload({
    name: list.name,
    customFacts: list.customFacts || []
  });
}

function publicListSearchText(item) {
  return [
    item.name,
    item.owner,
    item.code,
    ...(item.payload?.customFacts || []).flatMap((fact) => [fact.question, fact.answer, fact.fact])
  ].filter(Boolean).join(" ").toLowerCase();
}

function publicListSummaries(db, search = "") {
  const items = [];
  Object.values(db.sharedLists || {}).forEach((entry) => {
    if (!entry?.payload?.customFacts?.length) return;
    items.push({
      id: "shared-" + entry.code,
      code: entry.code,
      name: entry.payload.name,
      owner: entry.owner || "Trivia Player",
      count: entry.payload.customFacts.length,
      createdAt: entry.createdAt || "",
      payload: entry.payload
    });
  });
  Object.values(db.users || {}).forEach((user) => {
    (user.progress?.customLists || []).forEach((list) => {
      if (list.visibility !== "public" || !Array.isArray(list.customFacts) || !list.customFacts.length) return;
      const payload = publicListPayloadFromCustomList(list);
      if (!payload.customFacts.length) return;
      items.push({
        id: "user-" + user.username.toLowerCase() + "-" + String(list.id || list.name),
        code: "",
        name: payload.name,
        owner: user.username || "Trivia Player",
        count: payload.customFacts.length,
        createdAt: list.createdAt || user.createdAt || "",
        payload
      });
    });
  });
  const seen = new Set();
  const query = String(search || "").trim().toLowerCase();
  return items
    .filter((item) => {
      const key = item.owner.toLowerCase() + "::" + item.name.toLowerCase() + "::" + JSON.stringify(item.payload.customFacts);
      if (seen.has(key)) return false;
      seen.add(key);
      return !query || publicListSearchText(item).includes(query);
    })
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
    .slice(0, 80);
}

function sendJson(res, status, payload) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 2_000_000) {
        req.destroy();
        reject(new Error("Request too large"));
      }
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });
  });
}

function defaultProgress(username) {
  return {
    playerName: username,
    avatar: "Quizzer",
    profilePicture: "spark",
    theme: "cosmic",
    points: 0,
    streak: 0,
    bestStreak: 0,
    answered: {},
    correctByTopic: {},
    attemptsByTopic: {},
    factMastery: {},
    unlocked: {},
    achievementCounts: {},
    achievementMilestones: {},
    customLists: [],
    currentRound: { count: 0, correct: 0 },
    recentQuestions: [],
    factMasteryDayStreak: { lastDate: "", current: 0 },
    conceptProgress: {},
    learningSubjects: [],
    learningSubtopics: [],
    hasSeenTour: false,
    login: { username }
  };
}

async function handleApi(req, res) {
  try {
    const apiUrl = new URL(req.url, `http://${req.headers.host || "127.0.0.1"}`);
    if (req.method === "GET" && apiUrl.pathname === "/api/public-lists") {
      const db = readDb();
      return sendJson(res, 200, { lists: publicListSummaries(db, apiUrl.searchParams.get("search") || "") });
    }

    if (req.method === "POST" && req.url === "/api/login") {
      const body = await readBody(req);
      const username = safeUsername(body.username);
      const password = String(body.password || "");
      const createAccount = Boolean(body.create);
      if (!username || !password) return sendJson(res, 400, { error: "Username and password are required." });

      const db = readDb();
      const key = username.toLowerCase();
      let user = db.users[key];
      if (!user) {
        if (!createAccount) return sendJson(res, 404, { error: "No account found with that username. Use Create Account first." });
        const passwordData = hashPassword(password);
        user = {
          username,
          salt: passwordData.salt,
          passwordHash: passwordData.hash,
          progress: defaultProgress(username),
          createdAt: new Date().toISOString()
        };
        user.progress.login = { username };
        db.users[key] = user;
        writeDb(db);
        return sendJson(res, 200, { created: true, progress: user.progress });
      }

      if (createAccount) return sendJson(res, 409, { error: "That username already exists. Log in instead." });
      if (!verifyPassword(password, user)) return sendJson(res, 401, { error: "That username or password does not match." });
      user.progress = { ...defaultProgress(user.username), ...(user.progress || {}), login: { username: user.username } };
      db.users[key] = user;
      writeDb(db);
      return sendJson(res, 200, { created: false, progress: user.progress });
    }

    if (req.method === "POST" && req.url === "/api/progress") {
      const body = await readBody(req);
      const username = safeUsername(body.username);
      if (!username || !body.progress) return sendJson(res, 400, { error: "Progress save needs a username and progress." });
      const db = readDb();
      const key = username.toLowerCase();
      const user = db.users[key];
      if (!user) return sendJson(res, 404, { error: "Account not found." });
      user.progress = { ...body.progress, login: { username: user.username } };
      db.users[key] = user;
      writeDb(db);
      return sendJson(res, 200, { ok: true });
    }


    if (req.method === "POST" && req.url === "/api/rename-account") {
      const body = await readBody(req);
      const username = safeUsername(body.username);
      const newUsername = safeUsername(body.newUsername);
      if (!username || !newUsername) return sendJson(res, 400, { error: "Current and new usernames are required." });
      const db = readDb();
      const oldKey = username.toLowerCase();
      const newKey = newUsername.toLowerCase();
      const user = db.users[oldKey];
      if (!user) return sendJson(res, 404, { error: "Account not found." });
      if (oldKey !== newKey && db.users[newKey]) return sendJson(res, 409, { error: "That username already exists." });
      user.username = newUsername;
      user.progress = {
        ...defaultProgress(newUsername),
        ...(body.progress || user.progress || {}),
        playerName: newUsername,
        login: { username: newUsername }
      };
      if (oldKey !== newKey) delete db.users[oldKey];
      db.users[newKey] = user;
      writeDb(db);
      return sendJson(res, 200, { ok: true, progress: user.progress });
    }

    if (req.method === "POST" && req.url === "/api/change-password") {
      const body = await readBody(req);
      const username = safeUsername(body.username);
      const password = String(body.password || "");
      if (!username || !password) return sendJson(res, 400, { error: "Username and new password are required." });
      const db = readDb();
      const key = username.toLowerCase();
      const user = db.users[key];
      if (!user) return sendJson(res, 404, { error: "Account not found." });
      const passwordData = hashPassword(password);
      user.salt = passwordData.salt;
      user.passwordHash = passwordData.hash;
      db.users[key] = user;
      writeDb(db);
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === "POST" && req.url === "/api/share-list") {
      const body = await readBody(req);
      const payload = cleanSharedListPayload(body.payload || body.list || {});
      if (!payload.customFacts.length) return sendJson(res, 400, { error: "A public shared list needs at least one custom trivia item." });
      const db = readDb();
      let code = shareCode();
      while (db.sharedLists[code]) code = shareCode();
      db.sharedLists[code] = {
        code,
        payload,
        owner: safeUsername(body.username),
        createdAt: new Date().toISOString()
      };
      writeDb(db);
      return sendJson(res, 200, { code });
    }

    if (req.method === "POST" && req.url === "/api/import-list") {
      const body = await readBody(req);
      const code = String(body.code || "").replace(/\D/g, "");
      if (!/^\d{10}$/.test(code)) return sendJson(res, 400, { error: "Enter a 10-digit import code." });
      const db = readDb();
      const shared = db.sharedLists[code];
      if (!shared) return sendJson(res, 404, { error: "No public list was found for that code." });
      return sendJson(res, 200, { code, payload: shared.payload });
    }

    if (req.method === "POST" && req.url === "/api/reset") {
      const body = await readBody(req);
      const username = safeUsername(body.username);
      if (!username) return sendJson(res, 400, { error: "Username is required." });
      const db = readDb();
      delete db.users[username.toLowerCase()];
      writeDb(db);
      return sendJson(res, 200, { ok: true });
    }

    sendJson(res, 404, { error: "API route not found." });
  } catch (error) {
    sendJson(res, 500, { error: error.message || "Server error." });
  }
}

function serveStatic(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const requested = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
  const filePath = path.normalize(path.join(root, requested));
  if (!filePath.startsWith(root) || filePath.includes(`${path.sep}data${path.sep}`)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  fs.readFile(filePath, (error, data) => {
    if (error) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    res.writeHead(200, { "content-type": mimeTypes[path.extname(filePath)] || "application/octet-stream" });
    res.end(data);
  });
}

function appHandler(req, res) {
  if (req.url.startsWith("/api/")) {
    handleApi(req, res);
    return;
  }
  serveStatic(req, res);
}

if (require.main === module) {
  const server = http.createServer(appHandler);
  server.listen(port, "127.0.0.1", () => {
    console.log(`Trivia Quest frontend + backend running at http://127.0.0.1:${port}/`);
  });
}

module.exports = appHandler;
