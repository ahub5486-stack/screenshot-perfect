<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Catalog is sample data in `src/data/catalog.ts`; replace it with live data behind `src/lib/myagent-config.ts`, the only place that names the MyAgent backend. Why: one boundary to wire, no mocked sign-in or billing.
- Visitor settings (language, currency, role preview, saved agents, drafts) live in `src/lib/prefs.tsx` on the device until the MyAgent backend owns accounts. Why: sign-in belongs to MyAgent, not this site.
- Agent avatars are CDN pointers in `src/assets/avatars/<agent id>.webp.asset.json`, resolved by `src/lib/avatars.ts`. Why: light thumbnails, nothing binary in the repo.
- Small-business agents live in `src/data/ground-agents.ts`, written from `scripts/agent-pictures/spec.py`; `sheet.sh` there makes a picture sheet and saves each avatar pointer at once. Why: `/tmp` is wiped between sessions, so list and pictures must land in the project immediately.
