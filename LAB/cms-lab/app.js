const express = require("express");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");

const app = express();

// --------------------
// Server & Storage Configuration
// --------------------

const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "docker-data");
const DATA_FILE = path.join(DATA_DIR, "posts.json");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// --------------------
// Persistent JSON Data Helpers
// --------------------

function ensureDataStore() {
    if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
        fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), "utf8");
    }
}

function readPosts() {
    ensureDataStore();
    try {
        const raw = fs.readFileSync(DATA_FILE, "utf8").trim();
        const parsed = raw ? JSON.parse(raw) : [];
        return parsed
            .map((post) => ({
                ...post,
                createdAt: new Date(post.createdAt || Date.now()),
                updatedAt: post.updatedAt ? new Date(post.updatedAt) : null
            }))
            .sort((a, b) => b.createdAt - a.createdAt);
    } catch (err) {
        console.error("Failed to read posts.json:", err);
        return [];
    }
}

function writePosts(posts) {
    ensureDataStore();
    fs.writeFileSync(DATA_FILE, JSON.stringify(posts, null, 2), "utf8");
}

function generateId() {
    return crypto.randomBytes(12).toString("hex");
}

// --------------------
// HEALTH CHECK
// --------------------

app.get("/health", (req, res) => {
    const posts = readPosts();
    res.json({
        status: "ok",
        storage: DATA_FILE,
        postsCount: posts.length
    });
});

// --------------------
// HOME PAGE
// Display all posts
// --------------------

app.get("/", (req, res) => {
    const posts = readPosts();
    res.render("posts", { posts });
});

// --------------------
// CREATE POST PAGE
// Display create-post form
// --------------------

app.get("/posts/new", (req, res) => {
    res.render("new-post");
});

// --------------------
// CREATE POST
// Save new post to persistent JSON storage
// --------------------

app.post("/posts", (req, res) => {
    const title = (req.body.title || "").trim();
    const content = (req.body.content || "").trim();
    const author = (req.body.author || "").trim();

    if (!title || !content || !author) {
        return res.status(400).send("Title, content and author are required.");
    }

    const posts = readPosts();
    posts.push({
        _id: generateId(),
        title,
        content,
        author,
        createdAt: new Date().toISOString()
    });
    writePosts(posts);

    res.redirect("/");
});

// --------------------
// VIEW INDIVIDUAL POST
// Retrieve post by _id
// --------------------

app.get("/posts/:id", (req, res) => {
    const posts = readPosts();
    const post = posts.find((item) => item._id === req.params.id);

    if (!post) {
        return res.status(404).send("Post not found.");
    }

    res.render("post", { post });
});

// --------------------
// EDIT POST PAGE
// Display existing post in edit form
// --------------------

app.get("/posts/:id/edit", (req, res) => {
    const posts = readPosts();
    const post = posts.find((item) => item._id === req.params.id);

    if (!post) {
        return res.status(404).send("Post not found.");
    }

    res.render("edit-post", { post });
});

// --------------------
// UPDATE POST
// Update existing post in persistent JSON storage
// --------------------

app.post("/posts/:id/edit", (req, res) => {
    const title = (req.body.title || "").trim();
    const content = (req.body.content || "").trim();
    const author = (req.body.author || "").trim();

    if (!title || !content || !author) {
        return res.status(400).send("Title, content and author are required.");
    }

    const posts = readPosts();
    const index = posts.findIndex((item) => item._id === req.params.id);

    if (index === -1) {
        return res.status(404).send("Post not found.");
    }

    posts[index] = {
        ...posts[index],
        title,
        content,
        author,
        updatedAt: new Date().toISOString()
    };
    writePosts(posts);

    res.redirect("/posts/" + req.params.id);
});

// --------------------
// DELETE POST
// Remove post from persistent JSON storage
// --------------------

app.post("/posts/:id/delete", (req, res) => {
    const posts = readPosts();
    const filtered = posts.filter((item) => item._id !== req.params.id);

    if (filtered.length === posts.length) {
        return res.status(404).send("Post not found.");
    }

    writePosts(filtered);
    res.redirect("/");
});

// --------------------
// START SERVER
// Ensure data directory exists and bind to 0.0.0.0
// --------------------

ensureDataStore();

app.listen(PORT, HOST, () => {
    console.log(`Simple CMS server running on http://${HOST}:${PORT}`);
    console.log(`Persistent data directory: ${DATA_DIR}`);
});
