// 2026-11-28: "Unlimited is never the meter" data guide. Rows + verbatim quotes live in data/unlimited-meter.json (re-read on vendor pages 2026-11-28);
// pricing_model text comes straight from data/vendors.json. Build guard (bottom of this file) fails if a quote or vendor id is missing/blank.
export const SLUG='guides/unlimited-is-never-the-meter.html';
export default function unlimitedGuide({D,V,P,BASE,SITE,esc,crumbs,crumbLd,ORG,cta,cite,related,hubLinks}){
  const byId=Object.fromEntries(V.map(v=>[v.id,v]));const CHK=D.checked,N=V.length,R=D.rows;
  const bad=[];for(const r of R){const v=byId[r.id];if(!v)bad.push(r.id+': not in vendors.json');if(!r.unlimited_quote||!r.url||!r.billed)bad.push(r.id+': missing quote/url/billed')}
  if(bad.length){console.error('unlimited-meter guard: '+bad.join('; '));process.exit(1)}
  const nS=R.filter(r=>r.kind==='saas').length,nH=R.filter(r=>r.kind==='selfhost').length,nT=R.filter(r=>r.kind==='trial').length;
  const answer=`Of the ${N} observability vendors in the O11y Watch dataset, ${R.length} use the word unlimited (or "no volume restrictions") on their pricing page. In every one, the unlimited item sits next to something that is still metered: ${nS} hosted vendors bill a separate meter (sessions, GB ingested or events), ${nH} self-hosted editions have no meter because the servers are yours, and ${nT} is a 14-day trial where the limit is the calendar. To compare plans, find the one thing the page does not call unlimited and estimate that number first.`;
  const title=`"Unlimited" on observability pricing pages: what is still billed (${R.length} of ${N} vendors, quoted) | ${SITE}`;
  const desc=`${R.length} of ${N} observability vendors say unlimited on their pricing page. Each row quotes the vendor and names the meter that is not unlimited: LogRocket, New Relic, Uptrace, GlitchTip, Honeybadger, Graylog, Bugsink, Dash0. Read ${CHK}.`;
  const faq=[
    ['Does "unlimited" on an observability pricing page mean unlimited usage?',`Not in any of the ${R.length} cases we found. Each pairs unlimited users, projects, hosts or event types with a separate billed meter, a self-hosted edition where you pay for the servers, or a time-limited trial. Quotes are in the table.`],
    ['Which observability tools say unlimited users?',`${R.filter(r=>/user|team member/.test(r.unlimited)).map(r=>r.vendor).join(', ')}. In each, the bill follows something else (GB ingested, events or errors per month, or your own servers).`],
    ['How did you pick these vendors?',D.method],
    ['What is not covered?',`Only ${R.length} of ${N} vendors matched, so this is a pattern in a subset, not a ranking. The dataset rows were last checked 2026-11-07; the unlimited wording was re-read on each vendor page on ${CHK}. Prices change; check the linked page before you buy.`],
  ];
  const hub=[SLUG,'"Unlimited" is never the meter',`${R.length} of ${N} vendors say unlimited; each row quotes the page and names what is still billed. Read ${CHK}.`];
  const kindLbl={saas:'Hosted: separate meter',selfhost:'Self-hosted: your servers',trial:'Trial: 14-day clock'};
  P(SLUG,title,desc,`
${crumbs([{href:'../index.html',label:'Home'},{href:'index.html',label:'Guides'},{href:'#',label:'Unlimited is never the meter'}])}
<div class="eyebrow">Vendor pages re-read ${esc(CHK)} · ${R.length} of ${N} vendors</div>
<h1 style="font-size:clamp(28px,4vw,44px);margin-top:8px">“Unlimited” is never the meter</h1>
<p class="lede" style="font-size:18px;color:var(--mut);max-width:760px"><b>Answer:</b> ${esc(answer)}</p>
<img src="../img/unlimited-meter.png" width="1024" height="576" alt="Chart: for each of 8 observability vendors, what is unlimited (left) and what is billed (right)" style="max-width:100%;height:auto;border-radius:8px;margin:12px 0" loading="lazy">
<h2 id="table">What is unlimited, and what is still billed</h2>
<div class="tw"><table><thead><tr><th>Vendor</th><th>Unlimited, in the vendor's words</th><th>Still metered</th><th>Dataset pricing model</th><th>Source</th></tr></thead><tbody>
${R.map(r=>{const v=byId[r.id];return `<tr data-vendor="${esc(r.id)}"><td><b><a href="../vendors/${esc(r.id)}.html">${esc(r.vendor)}</a></b><div class="sm mut">${esc(kindLbl[r.kind])}</div></td><td class="sm">“${esc(r.unlimited_quote)}”${r.unlimited_quote2?`<br>“${esc(r.unlimited_quote2)}”`:''}</td><td class="sm"><b>${esc(r.billed)}</b></td><td class="sm">${esc(v.pricing_model||'not stated')}</td><td class="sm"><a href="${esc(r.url)}" rel="nofollow noopener">vendor page</a> · read ${esc(CHK)}</td></tr>`}).join('')}
</tbody></table></div>
<p class="sm mut">“Still metered” is the O11y Watch reading of the same page: the item the page prices instead of calling it unlimited. “Dataset pricing model” is the text in our public dataset (rows checked 2026-11-07).</p>
<h2 id="how">How to use this when comparing plans</h2>
<ol>
<li><b>Find the meter.</b> Read the pricing page for the item it does not call unlimited: sessions, GB ingested, events, errors per month.</li>
<li><b>Estimate that one number</b> for your own system before comparing plan prices.</li>
<li><b>Check what happens past it:</b> some vendors stop collecting at the cap, some bill overage. See each vendor's page in the <a href="../directory.html">directory</a>.</li>
</ol>
<h2 id="method">Method and limits</h2>
<p class="sm">${esc(D.method)} ${R.length} of ${N} is a subset: this describes a pattern, not every vendor, and says nothing about quality or total cost. Compare all ${N} side by side on the <a href="../compare.html">compare page</a>.</p>
${cta('Get told when a pricing page changes','Weekly email when an observability pricing page changes, with the source link.','guide-unlimited-meter','Subscribe free')}
<h2>FAQ</h2>
${faq.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
${related([['../compare.html','Compare free tiers and pricing for all '+N+' vendors'],['../directory.html','Directory of '+N+' observability vendors'],['cheapest-apm.html','Cheapest APM'],['cheapest-errors.html','Cheapest error tracking'],['cheapest-logs.html','Cheapest logs'],['cut-datadog-bill-without-migrating.html','Cut your Datadog bill without migrating']])}
${cite(`Unlimited vs billed meters on ${R.length} observability pricing pages, read ${CHK}`)}
`,'../',[
    ORG,
    crumbLd([{label:'Home',href:BASE+'/'},{label:'Guides',href:BASE+'/guides/'},{label:'Unlimited is never the meter',href:BASE+'/guides/unlimited-is-never-the-meter'}]),
    {'@context':'https://schema.org','@type':'Article',headline:'“Unlimited” is never the meter: what observability pricing pages still bill',description:desc,datePublished:CHK,dateModified:CHK,author:{'@id':BASE+'/#org'},publisher:{'@id':BASE+'/#org'},mainEntityOfPage:BASE+'/guides/unlimited-is-never-the-meter'},
    {'@context':'https://schema.org','@type':'FAQPage',mainEntity:faq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}
  ]);
  hubLinks.unshift(hub);
  return {file:SLUG};
}
