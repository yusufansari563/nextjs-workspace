---
name: Map Learning Titles To Pages
description: "Update Learning.md by adding associated page names/routes under each relevant tutorial title section."
argument-hint: "Optional: sections to target (e.g., Routing Fundamentals, Metadata, Auth)"
agent: "agent"
tools: [read, search, edit]
---
Update [Learning.md](./Learning.md) so each relevant tutorial section has the associated page names and routes from this workspace directly below the section title.

## Inputs
- Optional argument: target sections to update. If omitted, update all relevant sections.
- Use current workspace routes/components as the source of truth.

## Required behavior
1. Read [Learning.md](./Learning.md).
2. Discover existing route/page/layout/component files from the app directory.
3. For each relevant section title, insert a concise "Associated page names" block immediately below the title.
4. Include page name, URL route, component type, and file path.
5. Keep existing section content and links unchanged.
6. Do not add markdown files; only update [Learning.md](./Learning.md).

## Formatting rules
- Keep entries concise and grouped by section.
- Use this list style per entry:
  - <Page Name> [<Component Type>]: <Route> (<File Path>)
- Preserve existing markdown heading levels.

## Output format
Return:
1. Updated sections list.
2. Number of mappings added.
3. Any sections skipped because no matching pages were found.
