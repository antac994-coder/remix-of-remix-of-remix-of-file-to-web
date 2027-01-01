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


## Phủ Hách Hòa site structure
- The site is a ported single-file vanilla page, not React components: markup in `content/phh-body.html` (outside `src` so Tailwind v4 does not scan it), stylesheet `public/phh/site.css`, scripts `public/phh/app-1.js`…`app-9.js` (loaded in order, sharing globals), rendered by `src/routes/index.tsx`. Why: the page's script owns the DOM, so edits go in those files.
- `/kien-truc` is a second vanilla page built the same way (`content/phh-arch-body.html`, `public/phh/arch/`); the two pages link with plain `<a href>` (full page loads). Why: each script owns its DOM and globals and cannot be torn down by the router.
- All five maps share one pan/zoom frame, `public/phh/map-view.js`; it zooms by resizing the drawing, not with `scale`, and labels are placed by `map-labels.js`. Why: pins and names keep their size and spread apart, and one frame behaves the same on every device.
- `src/styles.css` (Tailwind v4) is linked only by the standalone React screens (404, error), never globally; the vanilla pages use Tailwind v3 classes from the prebuilt `public/phh/tailwind.css`, linked last on both pages — do not rewrite them to v4 names. After adding or changing a class in `content/`, `public/phh/` or the two page route files, run `bun run build:phh-css` (theme in `public/phh/tailwind-config.js`; `src/test/phh-tailwind.test.ts` fails when the file is stale). Why: v4 preflight changes the ported layout, and the in-browser Tailwind runtime made loading and every tab switch stutter.
- The reference library's texts are in `public/phh/ref-docs.json` (blocks keyed by slug), listed by `REF_DOCS` in `app-1.js` and fetched when the tab opens. It is public, so staff-only facts never go in it; Mật Vọng clues live only in the table `phh_clues`. Why: inlined, it slowed every visit.
- The Han font "PHH Han" is served in pieces (`phh-han-<weight>-core` for the characters in the site's own text, numbered files for the rest by code range), declared in `public/phh/site.css` with the core faces last; the icon library is self-hosted at `public/phh/vendor/lucide.min.js` and deferred. Why: the whole font was 14 MB and blocked nothing but still downloaded on every visit.
- Images, fonts, music and the sprite pack have Lovable pointers in `src/assets/phh/`. Keep each original file backed up under `public` at its pointer URL (`public/__l5e/assets-v1/...`) so other hosts can serve the same paths. Be Vietnam Pro and Noto Serif are served from `public/phh/fonts/google/`.
- The page scripts read and write localStorage documents and call `window.PHH_CLOUD` / `window.PHH_ARCH_CLOUD`, provided by `src/lib/phh-cloud.ts` and `src/lib/phh-arch.ts`. Why: the scripts are synchronous, so persistence is added around them, not inside them.
- Quests and hidden hints live in their own tables, reachable only through the `quest_*` database functions (a hint's text is withheld until accepted; `quest_rewards` keyed by assignment makes a second payout impossible). `src/lib/phh-quests.ts` is the browser side, `QuestGate` the blocking dialog on every vanilla page, `public/phh/app-8.js` the staff screen. Why: money and hidden text cannot depend on page code.
- Device notifications are standard Web Push sent by `src/lib/web-push.server.ts`, signed with a key derived from the seed in table `push_key` (created once by its migration; the optional secret `PHH_PUSH_KEY_SEED` overrides it), and shown by `public/phh-push-sw.js`, which must never cache pages. Why: no messaging account is needed; changing the seed disconnects every subscribed device until its owner next opens the site.
- `ADMIN_STATE_KEY_PERMS` in `src/lib/phh-sync.ts` mirrors `admin_state_key_perms` in the database; keep the two in step. Visitors and players read the shared admin document only through `site_admin_state_read`; a new key there is admin-only until listed in `phh_admin_state_view`. Why: that document also holds staff-only records.
- Animations live in `public/phh/motion.css` (both pages) and `public/phh/motion.js` (home page scroll reveals), use the standalone `translate`/`scale`/`rotate` properties instead of `transform`, and sit inside `prefers-reduced-motion: no-preference`. Why: the markup already carries Tailwind transforms, and scroll reveals must only hide elements the script has marked.
- `src/lib/phh-cloud.ts` fills those documents from Lovable Cloud for the signed-in user (the Lovable Auth session) before the scripts are injected and saves their writes back; `src/lib/phh-arch.ts` does the same for architecture plans. Sign-in, roles, money (`bank_*`, `lot_order_*`, `tcl_hire`), guards and spins, roulette and Mật Vọng results (`roulette_*`, `matvong_*`) and admin powers (`admin_*`, `admin_members`) are decided by database functions, RLS and triggers; the page's permission checks (`PHH_CLOUD.can`) only hide controls. Why: anything in the browser can be edited by its user.
- Accounts are Netlify Identity accounts, used only through `src/lib/phh-auth.ts` and `PHH_CLOUD` (`signIn`, `signUp`, `requestRecovery`, `changePassword`); never call `supabase.auth`. `phh_migration.accounts` links an account to its profile by email at the first sign-in. Email confirmation is off by the owner's choice: never check `confirmedAt`, and sign in right after `signup`. Why: the server often has only the token, which lacks that field, and sign-up returns no session.
- A profile row is created on the server by `phh_provision_user` through `ensureOwnProfile` when the page loads for an account without one, and the player sends the character sheet once through `profile_register`; an account still on its automatic `user_<hex>` username has not registered. Why: the character sheet is filled in before the account exists, so it waits in the browser until the first signed-in load.
- Off Netlify (Vercel), `src/lib/identity-bridge.server.ts` forwards `/.netlify/identity/*` to the Netlify site and checks the sign-in cookie there; that host needs the variables `NETLIFY_DB_URL` and `PHH_SUPREME_ADMIN_EMAIL`, plus `PHH_IDENTITY_ORIGIN` if the Netlify site is renamed. Why: accounts and the database stay on Netlify, and their SDKs only configure themselves there.
- Deleting a player goes through `src/lib/phh-accounts.server.ts`, which removes the sign-in account through the Identity API (`src/lib/identity.server.ts`) and then the player's rows. Why: `profiles` has no foreign key to the account.
- `database/*.sql`, in number order, is the readable copy of every schema change; apply each new one as a new migration. A copied project starts with empty tables: reload the `INSERT` rows of `01` and `10`. Why: editing those files changes nothing in the database, and without clue rows Mật Vọng stops working.
- The first Siêu QTV is the address in the environment variable `PHH_SUPREME_ADMIN_EMAIL`, never written in the repo. `src/lib/phh-identity.server.ts` gives that account every permission once, at its first sign-in; its `admin_invites` row is the receipt. Why: only the owner decides who gets full rights, and the repo is public.

## Token-saving mode (always on, set by the owner)
- Read only the files and line ranges the request needs; search first, never open whole large files (`content/`, `public/phh/app-*.js`) to browse.
- Make the smallest change that solves the request. No extra features, refactors, subagents or workflows unless asked.
- Check only what changed, once. Keep progress notes to one line and final answers short, in Vietnamese.
