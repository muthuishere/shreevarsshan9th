#!/usr/bin/env bash
# Deploy site/ to Cloudflare Pages project "shreevarsshan9th" (custom domain shreevarsshan9th.muthuishere.site).
# Run via: sec run CLOUDFLARE_ALLPURPOSE_TOKEN,CLOUDFLARE_ACCOUNT_ID -- ./deploy.sh
set -euo pipefail
cd "$(dirname "$0")"
export CLOUDFLARE_API_TOKEN="$CLOUDFLARE_ALLPURPOSE_TOKEN"
P=shreevarsshan9th; D=shreevarsshan9th.muthuishere.site
API=https://api.cloudflare.com/client/v4; H="Authorization: Bearer $CLOUDFLARE_API_TOKEN"
curl -sS "$API/accounts/$CLOUDFLARE_ACCOUNT_ID/pages/projects/$P" -H "$H" | jq -e .success >/dev/null 2>&1 || \
  curl -sS -X POST "$API/accounts/$CLOUDFLARE_ACCOUNT_ID/pages/projects" -H "$H" -H "Content-Type: application/json" \
    -d "{\"name\":\"$P\",\"production_branch\":\"main\"}" | jq -c '{created:.success,errors}'
OUT=$(mktemp -d); rsync -a --exclude "_work" --exclude ".*" site/ "$OUT/"
wrangler pages deploy "$OUT" --project-name "$P" --branch main --commit-dirty=true 2>&1 | tail -3; rm -rf "$OUT"
curl -sS "$API/accounts/$CLOUDFLARE_ACCOUNT_ID/pages/projects/$P/domains" -H "$H" | jq -e --arg d "$D" '[.result[]?.name]|index($d)' >/dev/null || \
  curl -sS -X POST "$API/accounts/$CLOUDFLARE_ACCOUNT_ID/pages/projects/$P/domains" -H "$H" -H "Content-Type: application/json" -d "{\"name\":\"$D\"}" | jq -c '{domain:.success,errors}'
Z=$(curl -sS "$API/zones?name=muthuishere.site" -H "$H" | jq -r '.result[0].id')
curl -sS "$API/zones/$Z/dns_records?name=$D" -H "$H" | jq -e '.result|length>0' >/dev/null || \
  curl -sS -X POST "$API/zones/$Z/dns_records" -H "$H" -H "Content-Type: application/json" \
    -d "{\"type\":\"CNAME\",\"name\":\"$D\",\"content\":\"$P.pages.dev\",\"proxied\":true}" | jq -c '{dns:.success,errors}'
