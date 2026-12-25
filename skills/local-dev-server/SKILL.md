---
name: local-dev-server
description: Start a local static web server on this Termux/Android device using Node.js so the user can preview a site in their browser. Use when asked to run a local dev server, preview front-end changes, or provide a localhost URL.
---

# Local dev server (Termux/Android)

This device has `node` available but no `python3` binary. Use the bundled Node server instead of `python3 -m http.server`.

## Start the server

Run from the project root you want to serve (the script serves the current working directory):

```bash
PORT=8000 nohup node scripts/serve.js > "$TMPDIR/local-dev-server.log" 2>&1 &
echo $! > "$TMPDIR/local-dev-server.pid"
sleep 1
cat "$TMPDIR/local-dev-server.log"
```

Resolve `scripts/serve.js` relative to this skill directory (Pi prints the skill path).

The log prints both the localhost URL and any LAN IP URL, for example:

```text
Serving /path/to/project at http://localhost:8000
Network: http://100.x.x.x:8000
```

Share the localhost URL with the user, plus the Network URL if they may open it from another device.

## Verify before sharing

```bash
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:8000/
```

Check key routes too (e.g. `/style.css`, `/theme.js`, `/blog/`) and confirm each returns 200. Do not tell the user it is ready before verifying.

## Stop the server

```bash
kill "$(cat "$TMPDIR/local-dev-server.pid")"
rm -f "$TMPDIR/local-dev-server.pid"
```

## Port conflicts

If port 8000 is already in use, either reuse the running server if it is serving the same directory, or choose another port:

```bash
PORT=8001 nohup node scripts/serve.js > "$TMPDIR/local-dev-server.log" 2>&1 &
echo $! > "$TMPDIR/local-dev-server.pid"
```

## Notes

- Use `$TMPDIR` for logs and PID files; avoid assuming `/tmp` is writable.
- The server binds `0.0.0.0`, serves extensionless `.html` routes and directory `index.html` files like GitHub Pages, and sends `Cache-Control: no-store`.
- Set `ROOT=/path/to/dir` to serve a directory other than the current working directory.
- Do not add the temporary server script or logs to the project repository.
