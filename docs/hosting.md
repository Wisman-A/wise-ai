# WISE Hosting V1

This is an opt-in public frontend prototype publisher. It is not a full-stack deployment service. No account-wide Cloudflare API token is required.

## Activation (Cloudflare account owner)

1. Confirm the Workers and KV free-plan limits and choose whether to enable hosting. Create a KV namespace dedicated to public WISE websites. Do not put private chat data or secrets in this namespace.
2. Deploy `hosting-worker.js` as a separate Worker named `wise-sites`, using the repository's `wrangler.hosting.jsonc` (now configured with the dedicated namespace). For Workers Builds, use `npx wrangler deploy --config wrangler.hosting.jsonc` as the deploy command, repository root, and Worker name `wise-sites`. Do not attach AI, authentication, or secret bindings to this public worker.
3. Bind that same namespace to the private WISE AI worker with binding name `WISE_HOSTING_KV`. The same binding is now present in the private `wrangler.jsonc`; the existing connector KV remains separate. The owner still needs to confirm a successful deployment.
4. Set private WISE AI Worker variables `WISE_HOSTING_ORIGIN` to the public hosting Worker's HTTPS origin (no path, and never the WISE AI login origin) and `WISE_HOSTING_FREE_CONFIRMED=true` only after confirming the desired plan. Keep these variables in deployment configuration as appropriate. Deploy both Workers and test a harmless sample before publishing real content.
5. In WISE AI use Publish on a Live Artifact, review source and confirm public visibility; use More > WISE Hosting to manage links and unpublish.

For a custom domain, use a hostname in a Cloudflare zone that you own and connect it to the public worker in Domains/Routes. A separate registrable domain from the private app is preferred. If changing the configured public origin, old paths remain on any old active worker routes until you disable them. Domain purchase, DNS and deployment are not automated by this code.

Public pages have a restrictive CSP with sandboxed scripts, no fetch connections, forms, embedded external resources or workers. This does not fully prevent malicious code, self-navigation, or abuse. Review source before publishing; never publish personal data, secrets, real login or payment collection. Anyone with the URL can access published HTML. KV is eventually consistent: publication and removal may take time, and previously downloaded copies cannot be recalled. The 20-site limit is a best-effort application limit, not an atomic quota. Free plan quotas still apply. Keep the public worker on a separate origin and do not add wildcard cookies or CORS trust.
