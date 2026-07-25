# Claude Skills — Hassaan's Collection

Central home for all my Claude skills, so any Claude account on any
machine can pull them.

## What's inside

| Folder | Contents |
| --- | --- |
| `user-skills/` | 49 personal skills (each folder = one skill with its `SKILL.md`) |
| `installed-plugin-skills/` | Skills that came from installed Claude Code plugins |

## Install on any machine

Claude Code loads personal skills from `~/.claude/skills` (Windows:
`C:\Users\<you>\.claude\skills`). Clone and copy:

**Windows (PowerShell):**

```powershell
git clone https://github.com/Hassaan146/claude-skills.git
Copy-Item -Recurse -Force claude-skills\user-skills\* "$env:USERPROFILE\.claude\skills\"
```

**macOS / Linux:**

```bash
git clone https://github.com/Hassaan146/claude-skills.git
mkdir -p ~/.claude/skills
cp -r claude-skills/user-skills/* ~/.claude/skills/
```

Restart the Claude Code session and every skill is available.

## Keeping it in sync

After editing a skill locally in `~/.claude/skills/<name>`, copy it back
here, commit, and push — every other machine then just `git pull`s.
