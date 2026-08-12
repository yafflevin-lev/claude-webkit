# Backlink disavow (N2) — likely the real ranking blocker

The profile looks toxic: Domain Trust 15, 988 links / 318 domains, only 1 homepage link, a spam
anchor pattern ("Start Own SEO business", "explore advanced guides and tips", "discover expert
strategies here"), a foreign geo skew (Germany 138, Finland 19, NL 17), and spam TLDs
(.monster .sbs .top .xyz). Combined with the total ranking collapse and March-2024 timing, this is
a strong candidate for what's holding the site down. Disavow is done in **Google Search Console**,
not WordPress.

## Cowork can build the candidate list from SE Ranking
1. Pull all referring domains: `DATA_getBacklinksRefDomains` (target `allaccessgaragedoors.com`,
   mode `domain`, limit high, order by `domain_inlink_rank`) — and full links via
   `DATA_getAllBacklinks` / `DATA_getBacklinksRaw`.
2. Flag as toxic-candidate any domain that matches several of:
   - generic/irrelevant anchor ("explore…", "discover…", "read more…", "Start Own SEO business")
   - spam TLD (.monster .sbs .top .xyz .info .dev-farm patterns)
   - country irrelevant to a San Diego garage business (DE, FI, NL, FR, etc.) with no real content
   - very low domain InLink Rank / obvious PBN footprint
   - sitewide/footer links across unrelated sites
3. **Keep** genuinely relevant links (local directories, real trade sites, US business listings).
4. Output a `disavow.txt` in Google's format:
   ```
   # Disavowed <date> — spam/irrelevant profile
   domain:example-spam.monster
   domain:another-pbn.top
   ```
   Disavow at the **domain:** level for these (not individual URLs).

## Then (owner, in GSC)
- Verify the property in Search Console if not already.
- Search Console → Disavow links tool → upload `disavow.txt`.
- Pair with GBP + on-page fixes; disavow alone is slow — expect weeks, and only after Google
  recrawls.

## Guardrail
Disavowing good links hurts. Have the owner (or an SEO) review the candidate list before upload.
Cowork proposes; a human approves.
