#!/usr/bin/env node
/**
 * Zero-dependency read-only uptime checker for jvlangai.com/alive.
 * Fetches live 4-bucket telemetry (s / r / w / u) from https://jvlangai.com/assets/v2/data/alive.json.
 * Never reads local API keys or sends user credentials.
 */

const ALIVE_URL = 'https://jvlangai.com/assets/v2/data/alive.json';
const UTM = 'utm_source=github&utm_medium=cli&utm_campaign=g1030-20';
const BOUNDARY_NOTE =
  'Boundary: Website reachability does NOT guarantee live API call success, model authenticity, or fund safety; a single failed probe does not prove a provider has shut down.';

const BUCKET_META = [
  { key: 's', label: 'Stable Online (s)' },
  { key: 'r', label: 'Recent Down (r)' },
  { key: 'w', label: 'Continuous Offline (w)' },
  { key: 'u', label: 'Insufficient Evidence (u)' },
];

async function main() {
  const args = process.argv.slice(2);
  const asJson = args.includes('--json');
  const query = args.filter((a) => !a.startsWith('--')).join(' ').trim().toLowerCase();

  const res = await fetch(ALIVE_URL, {
    headers: { 'user-agent': 'ai-api-relay-monitor-cli/1.0' },
  });
  if (!res.ok) {
    console.error(`Failed to fetch ${ALIVE_URL}: HTTP ${res.status}`);
    process.exit(1);
  }

  const data = await res.json();
  const s = Array.isArray(data.s) ? data.s : [];
  const r = Array.isArray(data.r) ? data.r : [];
  const w = Array.isArray(data.w) ? data.w : [];
  const u = Array.isArray(data.u) ? data.u : [];
  const total = s.length + r.length + w.length + u.length;

  const summary = {
    day: data.day || 'unknown',
    total,
    stable: s.length,
    recentDown: r.length,
    continuousOffline: w.length,
    insufficientEvidence: u.length,
    stableRatePct: total > 0 ? Number(((s.length / total) * 100).toFixed(1)) : 0,
    aliveBoardUrl: `https://jvlangai.com/alive?${UTM}`,
    boundaryNote: BOUNDARY_NOTE,
  };

  if (!query) {
    const out = {
      ...summary,
      recentDownSample: r.slice(0, 10).map((x) => ({
        name: x.n,
        host: x.h,
        failDays: x.fail,
        observedDays: x.obs,
        failedDates: x.fd || [],
      })),
    };
    if (asJson) {
      console.log(JSON.stringify(out, null, 2));
      return;
    }
    console.log(`=== jvlangai.com Live Relay Uptime (${summary.day}) ===`);
    console.log(
      `Total: ${summary.total} | Stable (s): ${summary.stable} (${summary.stableRatePct}%) | Recent Down (r): ${summary.recentDown} | Continuous Offline (w): ${summary.continuousOffline} | Insufficient (u): ${summary.insufficientEvidence}`
    );
    if (r.length > 0) {
      console.log('\nRecent Down / Fluctuating (r):');
      for (const item of r) {
        const dates = Array.isArray(item.fd) && item.fd.length ? item.fd.join(',') : '-';
        console.log(`  - ${item.n} (${item.h}) | fail=${item.fail}/${item.obs} | failedDates=${dates}`);
      }
    }
    console.log(`\nLive board: ${summary.aliveBoardUrl}`);
    console.log(BOUNDARY_NOTE);
    return;
  }

  const matches = [];
  for (const b of BUCKET_META) {
    const list = Array.isArray(data[b.key]) ? data[b.key] : [];
    for (const item of list) {
      const hay = `${item.n || ''} ${item.h || ''} ${item.d || ''}`.toLowerCase();
      if (hay.includes(query)) {
        matches.push({
          bucket: b.key,
          bucketLabel: b.label,
          name: item.n,
          host: item.h,
          quotes: item.q ?? 0,
          okDays: item.ok ?? 0,
          failDays: item.fail ?? 0,
          observedDays: item.obs ?? 0,
          failedDates: item.fd || [],
          lastChecked: item.t || 'unknown',
          detailUrl: item.d ? `https://jvlangai.com${item.d}?${UTM}` : summary.aliveBoardUrl,
        });
      }
    }
  }

  if (asJson) {
    console.log(JSON.stringify({ day: summary.day, query, matchCount: matches.length, matches: matches.slice(0, 20), boundaryNote: BOUNDARY_NOTE }, null, 2));
    return;
  }

  console.log(`=== Search "${query}" (${summary.day}) — ${matches.length} match(es) ===`);
  for (const m of matches.slice(0, 15)) {
    const dates = m.failedDates.length ? m.failedDates.join(',') : 'none';
    console.log(
      `- [${m.bucketLabel}] ${m.name} (${m.host}) | quotes=${m.quotes} | ok=${m.okDays} fail=${m.failDays} obs=${m.observedDays} | failedDates=${dates} | checked=${m.lastChecked}`
    );
    console.log(`  Detail: ${m.detailUrl}`);
  }
  if (matches.length === 0) {
    console.log(`No provider matched "${query}". Check full board: ${summary.aliveBoardUrl}`);
  }
  console.log(`\n${BOUNDARY_NOTE}`);
}

main().catch((err) => {
  console.error(err?.message || err);
  process.exit(1);
});
