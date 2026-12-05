const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

loadEnv();
const root = __dirname;
const port = Number(process.env.PORT) || 3000;
const lessons = [
    { id: "ai", title: "Artificial Intelligence", description: "Learn what AI is and how it helps computers perform useful tasks.", href: "/ai.html", level: "Beginner" },
    { id: "ml", title: "Machine Learning", description: "Discover how computers find patterns in data and make predictions.", href: "/ml.html", level: "Beginner" },
    { id: "genai", title: "Generative AI", description: "Understand how models create text, images, code, and more.", href: "/genai.html", level: "Beginner" }
];

const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    if (req.method === "GET" && url.pathname === "/api/health") return json(res, 200, { status: "ok", service: "AI Learning Hub API" });
    if (req.method === "GET" && url.pathname === "/api/lessons") return json(res, 200, { lessons });
    if (req.method === "POST" && url.pathname === "/api/ask") return askTutor(req, res);
    if (req.method !== "GET" && req.method !== "HEAD") return json(res, 405, { error: "Method not allowed." });
    return serveFile(url.pathname, res, req.method === "HEAD");
});

server.listen(port, () => console.log(`AI Learning Hub is running at http://localhost:${port}`));

async function askTutor(req, res) {
    let body;
    try { body = await readJson(req); }
    catch { return json(res, 400, { error: "Please send a valid JSON question." }); }
    const question = typeof body.question === "string" ? body.question.trim() : "";
    if (!question || question.length > 1000) return json(res, 400, { error: "Write a question of 1–1000 characters." });
    if (!process.env.GROQ_API_KEY) return json(res, 503, { error: "The AI tutor is not connected yet. Add your Groq API key to the server’s .env file and restart it." });

    try {
        const upstream = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: { "Authorization": `Bearer ${process.env.GROQ_API_KEY}`, "Content-Type": "application/json" },
            body: JSON.stringify({
                model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
                temperature: 0.5,
                max_tokens: 500,
                messages: [
                    { role: "system", content: "You are the AI Learning Hub tutor. Help beginners understand artificial intelligence in clear, friendly language. Explain unfamiliar terms, use everyday examples, keep answers concise, and encourage learning. If asked something unrelated, gently guide the learner back to AI." },
                    { role: "user", content: question }
                ]
            })
        });
        const data = await upstream.json().catch(() => ({}));
        if (!upstream.ok) {
            console.error("Groq request failed:", upstream.status, data.error?.message || "Provider error");
            return json(res, 502, { error: "The AI provider could not answer right now. Please try again later." });
        }
        const answer = data.choices?.[0]?.message?.content?.trim();
        if (!answer) return json(res, 502, { error: "The AI tutor returned an empty answer. Please try again." });
        return json(res, 200, { answer });
    } catch (error) {
        console.error("Tutor connection failed:", error.message);
        return json(res, 502, { error: "Could not connect to the AI tutor. Check the server connection and try again." });
    }
}

function serveFile(urlPath, res, headOnly) {
    const pathname = urlPath === "/" ? "/index.html" : decodeURIComponent(urlPath);
    const filePath = path.resolve(root, `.${pathname}`);
    if (!filePath.startsWith(root + path.sep)) return json(res, 403, { error: "Forbidden." });
    fs.readFile(filePath, (error, content) => {
        if (error) return json(res, 404, { error: "Page not found." });
        const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8" };
        res.writeHead(200, { "Content-Type": types[path.extname(filePath)] || "application/octet-stream", "X-Content-Type-Options": "nosniff" });
        res.end(headOnly ? undefined : content);
    });
}

function readJson(req) {
    return new Promise((resolve, reject) => {
        let raw = "";
        req.on("data", chunk => { raw += chunk; if (raw.length > 10000) { reject(new Error("Payload too large")); req.destroy(); } });
        req.on("end", () => { try { resolve(JSON.parse(raw)); } catch (error) { reject(error); } });
        req.on("error", reject);
    });
}

function json(res, status, data) {
    res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
    res.end(JSON.stringify(data));
}

function loadEnv() {
    try {
        for (const line of fs.readFileSync(path.join(__dirname, ".env"), "utf8").split(/\r?\n/)) {
            const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
            if (match && !Object.hasOwn(process.env, match[1])) process.env[match[1]] = match[2].replace(/^(['"])(.*)\1$/, "$2");
        }
    } catch (error) { if (error.code !== "ENOENT") throw error; }
}
