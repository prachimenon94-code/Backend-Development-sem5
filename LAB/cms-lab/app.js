const express = require("express");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "data");
const DATA_FILE = path.join(DATA_DIR, "posts.json");
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
function ensureDataFile() { fs.mkdirSync(DATA_DIR, { recursive: true }); if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, "[]", "utf8"); }
function readPosts() { ensureDataFile(); return JSON.parse(fs.readFileSync(DATA_FILE, "utf8")); }
function writePosts(posts) { ensureDataFile(); fs.writeFileSync(DATA_FILE, JSON.stringify(posts, null, 2), "utf8"); }
function findPost(id) { return readPosts().find((post) => post.id === id); }
app.get("/", (req, res) => { const posts = readPosts().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); res.render("posts", { posts }); });
app.get("/posts/new", (req, res) => res.render("new-post"));
app.post("/posts", (req, res) => { const { title, content, author } = req.body; if (!title || !content || !author) return res.status(400).send("Title, content and author are required."); const posts = readPosts(); posts.push({ id: crypto.randomUUID(), title, content, author, createdAt: new Date().toISOString() }); writePosts(posts); res.redirect("/"); });
app.get("/posts/:id", (req, res) => { const post = findPost(req.params.id); if (!post) return res.status(404).send("Post not found."); res.render("post", { post }); });
app.get("/posts/:id/edit", (req, res) => { const post = findPost(req.params.id); if (!post) return res.status(404).send("Post not found."); res.render("edit-post", { post }); });
app.post("/posts/:id/edit", (req, res) => { const { title, content, author } = req.body; if (!title || !content || !author) return res.status(400).send("Title, content and author are required."); const posts = readPosts(); const index = posts.findIndex((post) => post.id === req.params.id); if (index === -1) return res.status(404).send("Post not found."); posts[index] = { ...posts[index], title, content, author, updatedAt: new Date().toISOString() }; writePosts(posts); res.redirect(`/posts/${req.params.id}`); });
app.post("/posts/:id/delete", (req, res) => { const posts = readPosts(); const remaining = posts.filter((post) => post.id !== req.params.id); if (remaining.length === posts.length) return res.status(404).send("Post not found."); writePosts(remaining); res.redirect("/"); });
ensureDataFile();
app.listen(PORT, "0.0.0.0", () => { console.log(`CMS running on http://0.0.0.0:${PORT}`); console.log(`Persistent data file: ${DATA_FILE}`); });
