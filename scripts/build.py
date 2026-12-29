#!/usr/bin/env python3
"""Checks the collection and writes the files made from bundles.json.

    python3 scripts/build.py           write the marketplace, the catalog, and the README table
    python3 scripts/build.py --check   change nothing, fail if something is wrong or out of date
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = json.loads((ROOT / "bundles.json").read_text(encoding="utf-8"))
BLOCKED = set(DATA["not_redistributable"])
SOURCES = DATA["sources"]


def read(folder):
    text = (folder / "SKILL.md").read_text(encoding="utf-8", errors="replace")
    head = re.match(r"---\r?\n(.*?)\r?\n---", text, re.S)
    if not head:
        return None, ""
    name = re.search(r"^name:\s*[\"']?([^\s\"']+)", head[1], re.M)
    desc = re.search(r"^description:\s*(.*?)(?=^[\w-]+:|\Z)", head[1], re.S | re.M)
    return name and name[1], re.sub(r"\s+", " ", desc[1]).strip(" >|-\"'") if desc else ""


def short(text, limit=150):
    text = text.replace("|", "/").replace("<", "&lt;")
    first = re.split(r"(?<=[.!?])\s", text)[0]
    return first if len(first) <= limit else first[:limit].rsplit(" ", 1)[0] + "…"


def main():
    folders = {p.name: p for p in sorted((ROOT / "skills").iterdir()) if p.is_dir()}
    errors, about, placed = [], {}, {}
    for bundle in DATA["bundles"]:
        for skill in bundle["skills"]:
            if skill in placed:
                errors.append(f"{skill} is in two bundles: {placed[skill]} and {bundle['name']}")
            placed[skill] = bundle["name"]
    errors += [f"{s} is not in any bundle" for s in folders if s not in placed]
    errors += [f"{s} is in {placed[s]} but has no folder" for s in placed if s not in folders]
    for skill, folder in folders.items():
        if not (folder / "SKILL.md").is_file():
            errors.append(f"{skill} has no SKILL.md")
            continue
        name, about[skill] = read(folder)
        if name != skill:
            errors.append(f"{skill}: the name in SKILL.md is {name}")
        if not about[skill]:
            errors.append(f"{skill} has no description")

    market = {
        "name": "hassaan-skills",
        "owner": {"name": "Muhammad Hassaan ul Mustafa", "url": "https://github.com/Hassaan146"},
        "metadata": {"description": "Claude skills sorted into bundles", "version": "3.0.0"},
        "plugins": [{"name": b["name"], "description": b["about"], "source": "./", "strict": False,
                     "skills": [f"./skills/{s}" for s in b["skills"] if s not in BLOCKED]} for b in DATA["bundles"]],
    }
    table = ["| Bundle | For | Skills |", "| --- | --- | --- |"]
    table += [f"| [`{b['name']}`](docs/CATALOG.md#{b['name']}) | {b['about']} | {len(b['skills'])} |" for b in DATA["bundles"]]
    catalog = ["# Catalog", "", f"{len(folders)} skills in {len(DATA['bundles'])} bundles. Made by `scripts/build.py`, so edit `bundles.json` or the skill itself.", ""]
    for b in DATA["bundles"]:
        catalog += [f"## {b['name']}", "", b["about"], "", "| Skill | What it does | From |", "| --- | --- | --- |"]
        for s in b["skills"]:
            src = SOURCES.get(s)
            link = f"[{src}](https://github.com/{src})" if src else ""
            catalog.append(f"| [{s}](../skills/{s}/SKILL.md) | {short(about.get(s, ''))} | {link} |")
        catalog.append("")
    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    start, end = "<!-- bundles:start -->", "<!-- bundles:end -->"
    readme = re.sub(f"{start}.*?{end}", lambda _: "\n".join([start, *table, end]), readme, flags=re.S)
    files = {".claude-plugin/marketplace.json": json.dumps(market, indent=2) + "\n", "docs/CATALOG.md": "\n".join(catalog), "README.md": readme}
    for path, text in files.items():
        file = ROOT / path
        if "--check" in sys.argv:
            if not file.is_file() or file.read_text(encoding="utf-8") != text:
                errors.append(f"{path} is out of date: run python3 scripts/build.py")
        else:
            file.parent.mkdir(exist_ok=True)
            file.write_text(text, encoding="utf-8")
    print("\n".join(errors) or f"{len(folders)} skills in {len(DATA['bundles'])} bundles, all valid.")
    sys.exit(bool(errors))


if __name__ == "__main__":
    main()
