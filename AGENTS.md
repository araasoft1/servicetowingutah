<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Standing rule: never delete client-supplied files

- Never delete, move or overwrite a file the client supplied for a task (photos, logos, PDFs, documents, screenshots) — not even after converting or replacing it. Leave the original where it is.
- Convert or copy instead of replacing; if a converted file exists, keep the source too.
- Never run a destructive command in the same step as a conversion, build or verification. Verify outputs first; if cleanup would help, ask.
- This protects client assets only. Temporary files the agent creates, and unused project code, may be cleaned up normally.
