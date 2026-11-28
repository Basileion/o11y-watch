# O11y Watch: move to its own domain (plan + checklist, nothing purchased)

Why: https://o11y-watch.pages.dev/ (root only) returns Cloudflare's "Suspected Phishing" page; /directory, /compare, /guides/* return 200. Appeal filed Nov 26, no reply as of Nov 28.
Three listings wait on a real domain: awesome-observability PR #187 (maintainer will reopen), BetaList, SaaSHub.

## Step 0: Kurt picks and buys the domain (his call, spend)
- RDAP on 2026-11-28 shows NO registration for: o11ywatch.com (Verisign), o11ywatch.dev (Google registry). Not verifiable from the box: .io, .watch, .app. Confirm at checkout.
- Cheapest clean route: Cloudflare Registrar (zone is created in the same Cloudflare account, so DNS + Pages just work). Price is shown at checkout; do not assume.
- After buying, tell Grok Bot the domain. Everything below is ready to run.

## Step 1: attach to Pages (agent, ~2 min, free)
1. `POST /accounts/{id}/pages/projects/o11y-watch/domains` body `{"name":"<domain>"}` (also add `www.<domain>` and redirect www -> apex, or the reverse).
2. DNS: if the zone is on Cloudflare, add the CNAME `<domain> -> o11y-watch.pages.dev` (proxied). Wait for domain status `active` + cert issued.
3. Verify: `curl -sI https://<domain>/` returns 200 (not the phishing page) and `/directory`, `/compare`, `/sitemap.xml` return 200.

## Step 2: make the new domain canonical (agent, one commit)
- Pages production env var `SITE_URL=https://<domain>`. The build reads it for canonical tags, sitemap, RSS, llms.txt, JSON-LD (scripts/build.mjs line 4). No code change needed.
- `scripts/indexnow.mjs` takes the base URL as argv[1]: `node scripts/indexnow.mjs https://<domain>` after the deploy (key file is hosted at /<key>.txt).
- Hardcoded old host to fix (found by grep 2026-11-28): scripts/visuals.mjs OG footer text (2 spots), scripts/build.mjs line 143 (`__GROW__` site tag, used by the growth tracker; change it to the new host so events keep one site name or keep the old one on purpose), data/changes.json (2 `source` links, keep as history), docs/*.md (marketing copy).
- Keep o11y-watch.pages.dev serving (canonical on every page points to the new domain, so Google consolidates there).
- Log as ONE variable in growth-loop/change-log.csv: `canonical_domain`.

## Step 3: Web Analytics + Search Console
- Agent: create a Web Analytics site for the new host (`POST /accounts/{id}/rum/site_info`, auto_install false) and set the Pages project web_analytics_tag/token (same two calls used for AuthCost on 2026-11-28).
- Kurt (1 minute): in Search Console add a Domain property `<domain>` and click Verify. If the zone is on Cloudflare, the agent can add the TXT record on request; the URL-prefix route also works via the existing meta tag in seo/head-extra.html.
- Agent after verify: submit https://<domain>/sitemap.xml via the Search Console API.

## Step 4: restore the blocked listings (drafts only; Kurt approves sends)
- awesome-observability PR #187: comment/reopen request with the new URL (maintainer said he would reopen once on its own domain). Needs Kurt OK before posting.
- BetaList, SaaSHub: submit with the new domain (account/form steps are Kurt's).
- awesome-sre-tools README line (/workspace/awesome-prs/awesome-sre-tools): swap URL if that PR is still open.
- X bios, directory submissions already live: update the link to the new domain.

## Step 5: post-move checks (agent; all must pass)
1. `curl -s https://<domain>/ | grep -c "Suspected Phishing"` = 0.
2. `<link rel=canonical>` on /, /directory, /guides/unlimited-is-never-the-meter all start with https://<domain>.
3. sitemap.xml `<loc>` values all start with https://<domain>; robots.txt Sitemap line matches.
4. IndexNow returns 200/202. Search Console sitemap status = Success after ~1 day.
5. Cloudflare Web Analytics shows the first pageload for the new host.

## Rollback
Remove the custom domain from the Pages project and delete the `SITE_URL` env var; next deploy restores pages.dev canonicals. Nothing else changes.

## Zero-cost fallback if Kurt does not want to buy yet
A second Pages project name (e.g. a different *.pages.dev subdomain) might not carry the flag, but it would duplicate the site and the cause of the flag on the current root is unknown. Not recommended before the appeal reply. Keep sending traffic to /directory, /compare and /guides/*.
