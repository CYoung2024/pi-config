# pi-config

Backup of my [Pi](https://pi.dev) configuration.

## What's tracked

- `settings.json` — core Pi settings (provider, model, UI prefs)

## Not tracked (keep locally)

- `auth.json` — API keys / provider logins
- `sessions/` — conversation history
- `models-store.json` — model catalog cache

## Restore

```bash
# Install Pi, then:
cp settings.json ~/.pi/agent/settings.json

# Authenticate separately (keys are not in the repo):
# e.g. `pi` then /login, or set provider env vars
```

## Platform notes

- Desktop and Termux share `settings.json`.
- Add a platform-specific `~/.pi/agent/AGENTS.md` where needed:
  - **Termux:** clipboard via `termux-clipboard-*`, storage under `/storage/emulated/0`.
  - **Desktop:** external editor, image paste, desktop browsers.
