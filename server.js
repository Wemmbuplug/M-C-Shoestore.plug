const express = require("express");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const DATA = path.join(__dirname, "data");
const read = (name) => {
    try {
        return JSON.parse(fs.readFileSync(path.join(DATA, name), "utf8"));
    }
    catch (e) {
        if (e.code === "ENOENT") return [];
        throw e;
    }
}
;
const write = (name, value) => fs.writeFileSync(path.join(DATA, name), JSON.stringify(value, null, 2));
const add = (name, item) => write(name, [...read(name), {
    ...item, at: new Date().toISOString()
}
]);
const text = (v, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const fail = (res, message, code = 400) => res.status(code).json( {
    error: message
});
const app = express();
app.use(express.json( {
    limit: "20kb"
}));
// Serve only the website files; data/, .git and server.js stay private
for (const dir of ["pages", "scripts", "styles", "assets"]) app.use("/" + dir, express.static(path.join(__dirname, dir)));
app.get(["/", "/index.html"], (req, res) => res.sendFile(path.join(__dirname, "index.html")));
// Sessions live in memory: restarting the server logs everyone out
const sessions = new Map();
const token = (req) => (req.headers.cookie || "").match(/(?:^|; )sid=([a-f0-9]+)/)?.[1];
function startSession(res, user) {
    const id = crypto.randomBytes(24).toString("hex");
    sessions.set(id, {
        name: user.name, email: user.email, country: user.country
    });
    res.cookie("sid", id, {
        httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production"
    });
    res.json( {
        name: user.name, country: user.country
    });
}
// Slow down password guessing: 20 tries per address per 15 minutes
const tries = new Map();
function limit(req, res, next) {
    const now = Date.now();
    const t = tries.get(req.ip);
    if (!t || now > t.until) tries.set(req.ip, {
        n: 1, until: now + 900000
    });
    else if (++t.n > 20) return fail(res, "Too many attempts. Try again later.", 429);
    next();
}
app.post("/api/signup", limit, async (req, res) => {
    const name = text(req.body.name);
    const email = text(req.body.email).toLowerCase();
    const password = String(req.body.password || "");
    if (!name || !isEmail(email)) return fail(res, "Enter your name and a valid email.");
    if (password.length < 8 || password.length > 72) return fail(res, "Use 8 to 72 characters for your password.");
    const country = text(req.body.country, 2);
    const hash = await bcrypt.hash(password, 12);
    const users = read("users.json");
    if (users.some((u) => u.email === email)) return fail(res, "That email already has an account.", 409);
    add("users.json", {
        name, email, country, hash
    });
    startSession(res, {
        name, email, country
    });
});
app.post("/api/login", limit, async (req, res) => {
    const email = text(req.body.email).toLowerCase();
    const user = read("users.json").find((u) => u.email === email);
    const ok = user && (await bcrypt.compare(String(req.body.password || ""), user.hash));
    if (!ok) return fail(res, "Wrong email or password.", 401);
    startSession(res, user);
});
app.post("/api/logout", (req, res) => {
    sessions.delete(token(req));
    res.clearCookie("sid").json( {
        ok: true
    });
});
app.get("/api/me", (req, res) => res.json(sessions.get(token(req)) || null));
app.get("/api/products", (req, res) => res.json(read("products.json")));
app.post("/api/orders", (req, res) => {
    const user = sessions.get(token(req));
    if (!user) return fail(res, "Please log in to place your order.", 401);
    const products = read("products.json");
    const items = Array.isArray(req.body.items) ? req.body.items.slice(0, 30) : [];
    const lines = items.map((i) => {
        const p = products.find((x) => x.id === i?.id);
        const qty = Number(i?.qty);
        const size = text(i?.size, 20);
        return p && size && Number.isInteger(qty) && qty > 0 && qty <= 10 ? {
            id: p.id, name: p.name, size, qty, price: p.price
        }
        : null;
    });
    if (!lines.length || lines.includes(null)) return fail(res, "Your bag has an invalid item.");
    const order = {
        number: "MC-" + crypto.randomBytes(4).toString("hex").toUpperCase(), email: user.email, lines, total: lines.reduce((sum, l) => sum + l.price * l.qty, 0)
    }
    ;
    // prices come from the server, not the browser
    add("orders.json", order);
    res.json(order);
});
app.post("/api/contact", limit, (req, res) => {
    const m = {
        name: text(req.body.name), email: text(req.body.email), topic: text(req.body.topic, 30), message: text(req.body.message, 2000)
    }
    ;
    if (!m.name || !isEmail(m.email) || !m.message) return fail(res, "Fill in your name, email and message.");
    add("messages.json", m);
    res.json( {
        ok: true
    });
});
app.post("/api/newsletter", limit, (req, res) => {
    const email = text(req.body.email).toLowerCase();
    if (!isEmail(email)) return fail(res, "Enter a valid email.");
    if (!read("subscribers.json").some((s) => s.email === email)) add("subscribers.json", {
        email
    });
    res.json( {
        ok: true
    });
});
fs.mkdirSync(DATA, {
    recursive: true
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`M&C Shoes running at http://localhost:${PORT}`));
