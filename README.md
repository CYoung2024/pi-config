# pi-config

Backup of my [Pi](https://pi.dev) configuration.

## What's tracked

- `settings.json` — core Pi settings (provider, model, UI prefs)
- `skills/` — custom Pi skills

## Skills

Custom skills live under `~/.pi/agent/skills/<name>/SKILL.md` and are backed up in `skills/`.

| Skill | Purpose |
| --- | --- |
| `local-dev-server` | Start/verify/stop a local static web server on Termux/Android with Node.js (no `python3` needed). Bundles `scripts/serve.js`; use it to preview a site via a localhost or LAN URL. |

## Not tracked (keep locally)

- `auth.json` — API keys / provider logins
- `sessions/` — conversation history
- `models-store.json` — model catalog cache

## Restore

```bash
# Install Pi, then:
cp settings.json ~/.pi/agent/settings.json
cp -R skills/. ~/.pi/agent/skills/

# Authenticate separately (keys are not in the repo):
# e.g. `pi` then /login, or set provider env vars
```

## Platform notes

- Desktop and Termux share `settings.json`.
- Add a platform-specific `~/.pi/agent/AGENTS.md` where needed:
  - **Termux:** clipboard via `termux-clipboard-*`, storage under `/storage/emulated/0`.
  - **Desktop:** external editor, image paste, desktop browsers.
