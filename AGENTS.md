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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Project architecture

- Keep the TanStack Start / React 19 stack and compatible fiber 9 / drei 10 packages; framework routing and SSR must remain supported by the platform.
- Centralize brand image sources in src/lib/assets.ts and render them through SmartImage; local overrides, actual original-site images and designed fallbacks must remain interchangeable.
- Lazy-load 3D behind ClientOnly and use locally constructed environment lighting; this avoids SSR browser access and external HDR dependencies.
- Shared navigation and consent live in SiteShell; content pages keep independent metadata and reuse section modules.
- Submit enquiry and application forms directly to the specified public form services; no custom server or database is needed for these workflows.
- Keep file-upload validation in a pure module with concrete tests; application formats and size limits must be enforced before sending.

- Read 3D material colors from the scene wrapper's inherited studio CSS tokens after mounting; local contrast bands and global themes then share the SSR-safe palette flow.
- Do not animate global route content from SiteShell effects; lazy route hydration can still be pending, so shared effects must not mutate its server-rendered markup.
- Scope contrast-section color roles through local CSS token overrides; shared text and controls remain legible without hardcoded component colors.
- Reveal animations must keep text readable before hydration and respect reduced motion; decorative movement must not hide essential content or move control hit targets.
- Case-study routes use un-nested route filenames so they render independently of the portfolio index; project media and facts reuse the central asset sources.
- Render footer services from the shared services data and derive team totals from the team array; repeated content cannot silently diverge.
- Render the reference-led homepage hero with a centralized photographic asset and live text and links; this preserves the supplied composition without baking interactions into an image.
- Animate the preloader with CSS using a proportional viewport of the original logo; wait for logo illumination and text reveal before fading into the unchanged intro film.
