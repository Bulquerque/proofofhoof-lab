#!/usr/bin/env node
/**
 * Zero-dependency traction snapshot for the Proof of Hoof agent lab.
 *
 * Usage:
 *   GITHUB_TOKEN=... node scripts/lab-traction.mjs > research/traction/YYYY-MM-DD.md
 *
 * Without a token, public issues/PRs/branches still work (rate-limited).
 * Traffic (views/clones) requires a token with push access.
 */
const REPO = process.env.LAB_REPO || 'marospaliga/proofofhoof-lab';
const TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
const API = 'https://api.github.com';

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'poh4-lab-traction',
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

async function get(path) {
  const res = await fetch(`${API}${path}`, { headers });
  if (!res.ok) return { error: res.status };
  return res.json();
}

const [issues, prs, branches, trafficViews, trafficClones, referrers] = await Promise.all([
  get(`/repos/${REPO}/issues?state=all&per_page=100`),
  get(`/repos/${REPO}/pulls?state=all&per_page=100`),
  get(`/repos/${REPO}/branches?per_page=100`),
  get(`/repos/${REPO}/traffic/views`),
  get(`/repos/${REPO}/traffic/clones`),
  get(`/repos/${REPO}/traffic/popular/referrers`),
]);

const issueList = Array.isArray(issues) ? issues.filter((i) => !i.pull_request) : [];
const prList = Array.isArray(prs) ? prs : [];
const branchList = Array.isArray(branches) ? branches : [];

const rows = issueList
  .map((i) => {
    const num = i.number;
    const refRe = new RegExp(`#${num}(?!\\d)|\\b${num}\\b|Q-${String(num).padStart(3, '0')}`, 'i');
    const linkedPrs = prList.filter((p) => refRe.test(`${p.title} ${p.body || ''} ${p.head?.ref || ''}`));
    const linkedBranches = branchList.filter((b) => refRe.test(b.name));
    return {
      number: num,
      title: i.title,
      state: i.state,
      labels: (i.labels || []).map((l) => (typeof l === 'string' ? l : l.name)).join(', '),
      comments: i.comments,
      reactions: i.reactions?.total_count ?? 0,
      linkedPrs: linkedPrs.length,
      linkedBranches: linkedBranches.length,
    };
  })
  .sort((a, b) => a.number - b.number);

const date = new Date().toISOString().slice(0, 10);
const out = [];
out.push(`# Lab traction snapshot — ${date}`);
out.push('');
out.push(`Repository: https://github.com/${REPO}`);
out.push('');
out.push('## Issues');
out.push('');
out.push('| # | Title | State | Labels | Comments | Reactions | Linked PRs | Linked branches |');
out.push('|---|---|---|---|---:|---:|---:|---:|');
for (const r of rows) {
  out.push(`| [#${r.number}](https://github.com/${REPO}/issues/${r.number}) | ${r.title.replace(/\|/g, '\\|')} | ${r.state} | ${r.labels} | ${r.comments} | ${r.reactions} | ${r.linkedPrs} | ${r.linkedBranches} |`);
}
out.push('');
out.push('## Pull requests / branches');
out.push('');
out.push(`- Pull requests: ${prList.length}${prList.length ? ` (${prList.map((p) => `#${p.number} ${p.state}`).join(', ')})` : ''}`);
out.push(`- Branches: ${branchList.map((b) => b.name).join(', ') || 'none'}`);
out.push('');
out.push('## Repository traffic (if token has push access)');
out.push('');
if (trafficViews?.count != null) {
  out.push(`- Views (last 14 days): ${trafficViews.count} · unique: ${trafficViews.uniques}`);
  out.push(`- Clones (last 14 days): ${trafficClones?.count ?? 'n/a'} · unique: ${trafficClones?.uniques ?? 'n/a'}`);
  if (Array.isArray(referrers) && referrers.length) {
    out.push(`- Top referrers: ${referrers.slice(0, 5).map((r) => `${r.referrer} (${r.count})`).join(', ')}`);
  }
} else {
  out.push('- Traffic unavailable (needs authenticated token with push access).');
}
out.push('');
out.push('_Traction is measured by comments, reactions, linked PRs/branches and repository traffic — not by hype._');
out.push('');

process.stdout.write(out.join('\n'));
