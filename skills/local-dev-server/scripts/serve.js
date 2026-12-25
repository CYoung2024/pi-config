#!/usr/bin/env node
"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");

const root = path.resolve(process.env.ROOT || process.cwd());
const port = Number(process.env.PORT || process.argv[2] || 8000);
const types = {
	".html": "text/html; charset=utf-8",
	".css": "text/css; charset=utf-8",
	".js": "text/javascript; charset=utf-8",
	".mjs": "text/javascript; charset=utf-8",
	".json": "application/json; charset=utf-8",
	".xml": "application/xml; charset=utf-8",
	".svg": "image/svg+xml",
	".png": "image/png",
	".jpg": "image/jpeg",
	".jpeg": "image/jpeg",
	".gif": "image/gif",
	".webp": "image/webp",
	".ico": "image/x-icon",
	".woff": "font/woff",
	".woff2": "font/woff2",
	".ttf": "font/ttf",
	".otf": "font/otf",
	".mp4": "video/mp4",
	".webm": "video/webm",
	".mp3": "audio/mpeg",
	".pdf": "application/pdf",
	".txt": "text/plain; charset=utf-8"
};

function resolveFile(urlPath) {
	let rel;
	try {
		rel = decodeURIComponent(urlPath);
	} catch {
		return null;
	}
	if (rel.includes("\0")) return null;

	const base = path.resolve(root, "." + rel);
	if (base !== root && !base.startsWith(root + path.sep)) return null;

	const candidates = rel.endsWith("/")
		? [path.join(base, "index.html")]
		: [base, base + ".html", path.join(base, "index.html")];

	for (const candidate of candidates) {
		try {
			if (fs.statSync(candidate).isFile()) return candidate;
		} catch { }
	}
	return null;
}

const server = http.createServer((req, res) => {
	if (req.method !== "GET" && req.method !== "HEAD") {
		res.writeHead(405, { Allow: "GET, HEAD" });
		return res.end("Method Not Allowed");
	}

	let pathname = "/";
	try {
		pathname = new URL(req.url, "http://localhost").pathname;
	} catch {
		res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
		return res.end("Bad Request");
	}

	const file = resolveFile(pathname);
	if (!file) {
		res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
		console.log(404, pathname);
		return res.end("Not Found");
	}

	const ext = path.extname(file).toLowerCase();
	res.writeHead(200, {
		"Content-Type": types[ext] || "application/octet-stream",
		"Cache-Control": "no-store"
	});
	if (req.method === "HEAD") return res.end();

	fs.createReadStream(file)
		.on("error", () => res.destroy())
		.pipe(res);
	console.log(200, pathname);
});

server.on("error", (error) => {
	if (error.code === "EADDRINUSE") {
		console.error(`Port ${port} is already in use. Try PORT=${port + 1}.`);
	} else {
		console.error(error.message);
	}
	process.exit(1);
});

server.listen(port, "0.0.0.0", () => {
	console.log(`Serving ${root} at http://localhost:${port}`);
	for (const entries of Object.values(os.networkInterfaces())) {
		for (const entry of entries || []) {
			if (entry.family === "IPv4" && !entry.internal) {
				console.log(`Network: http://${entry.address}:${port}`);
			}
		}
	}
});
