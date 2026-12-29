// StandardWise "Business News" bar — global business/regulatory headlines
// from documented-permission official sources only (amended 29 Dec 2026
// at Ayman's request: global scope, bar named simply "Business News" /
// «أخبار الأعمال»; strict legal/financial safety standard).
//
// Google News RSS was REMOVED earlier on 29 Dec 2026: its feed notice
// limits use to personal, non-commercial feed readers, which does not
// cover this commercial site. A source is included ONLY where a
// documented permission / open licence / official syndication basis
// covers commercial display of headline + source + link. Terms checked
// 29 Dec 2026; basis URL recorded for every source:
//
//   1. US Federal Reserve — all press releases (EN). Board policy: unless
//      otherwise indicated, Board website information is public domain
//      and may be copied/distributed without permission, citing the Board.
//      Basis: https://www.federalreserve.gov/disclaimer.htm
//      Feed:  https://www.federalreserve.gov/feeds/press_all.xml
//   2. European Central Bank — press releases (EN). Free use of
//      information obtained directly from the site if accurate and the
//      ECB is cited; business-site linking contemplated (no framing —
//      our links open a new tab).
//      Basis: https://www.bankingsupervision.europa.eu/services/disclaimer/html/index.en.html
//      Feed:  https://www.ecb.europa.eu/rss/press.xml
//   3. European Commission Press Corner (EN, business-keyword filtered).
//      EU-owned website content is licensed CC BY 4.0: reuse incl.
//      commercial reuse allowed with credit and changes indicated.
//      We show the headline unchanged, credited, linked to the original.
//      Basis: https://commission.europa.eu/legal-notice_en
//      Feed:  https://ec.europa.eu/commission/presscorner/api/rss?language=en
//      (language=ar returns English items, so it is NOT used for Arabic.)
//   4. Bank of Canada — press releases (EN). Terms permit users to
//      freely use, copy, distribute and transmit website content with
//      attribution and changes indicated (banknote images, logo/wordmark
//      and third-party content excepted — none used here).
//      Basis: https://www.bankofcanada.ca/terms/
//      Feed:  https://www.bankofcanada.ca/content_type/press-releases/feed/
//   5. HM Treasury via GOV.UK (EN). Most GOV.UK content is Crown
//      copyright published under the Open Government Licence v3.0:
//      copy/publish/distribute/adapt and exploit commercially with
//      source acknowledgement (headline credited + linked here).
//      Basis: https://www.gov.uk/help/terms-conditions
//      Feed:  https://www.gov.uk/search/news-and-communications.atom?organisations%5B%5D=hm-treasury
//   6. US Securities and Exchange Commission — press releases (EN).
//      SEC states that unless a copyright is indicated, SEC information
//      is in the public domain and may be copied and distributed without
//      permission (acknowledgment appreciated — we credit the SEC);
//      SEC releases are US federal works (17 U.S.C. §105).
//      Basis: https://www.sec.gov/files/nb/secfacebookterms.htm
//      Feed:  https://www.sec.gov/news/pressreleases.rss
//   7. US Energy Information Administration — Today in Energy (EN).
//      US government publications are public domain; use/distribution
//      allowed with acknowledgement (photos/logo/third-party excluded —
//      headline + source + link only here).
//      Basis: https://www.eia.gov/about/copyrights_reuse.php
//      Feed:  https://www.eia.gov/rss/todayinenergy.xml
//   8. Bank for International Settlements — press releases (EN). Terms
//      allow reproduction of a limited extract (≤400 words / 10%) in
//      other publications or products free of charge if BIS is cited
//      with a note/link to the original — a headline + source + direct
//      link is within that basis.
//      Basis: https://www.bis.org/about/terms-conditions
//      Feed:  https://www.bis.org/doclist/all_pressrels.rss
//   9. Statistics Canada — The Daily (EN, business-keyword filtered).
//      Statistics Canada Open Licence: worldwide royalty-free licence
//      to use, reproduce, publish, freely distribute or sell the
//      information, accurately, with source acknowledgement.
//      Basis: https://www150.statcan.gc.ca/n1/en/reference/licence-eng.html
//      Feed:  https://www150.statcan.gc.ca/n1/rss/dai-quo/0-eng.atom
//  10. SFDA — Saudi Food and Drug Authority (EN + AR). Its official RSS
//      page says the services "allow the automatic display of news on
//      your site" and instructs: "copy the link and place it in the RSS
//      reader on your site". Filtered to /news/ items only.
//      Basis: https://sfda.gov.sa/en/rss  |  https://sfda.gov.sa/ar/rss
//      Feeds: https://oldsfda.sfda.gov.sa/en/news.xml,
//             https://sfda.gov.sa/en/rss.xml,
//             https://oldsfda.sfda.gov.sa/ar/news.xml,
//             https://sfda.gov.sa/ar/rss.xml
//
// EXCLUDED under the strict standard (terms silent, unclear,
// personal/non-commercial only, prohibiting redistribution/commercial
// display, or no usable permitted feed) — silence is NOT permission:
// Google News, Youm7 / اليوم السابع, all Facebook/Meta resources,
// Enterprise AM, Arab News, SPA, MENA, SAMA, Saudi CMA, ZATCA, CBE, EGX,
// Egyptian ministries/Tax Authority, Amwal Al Ghad, Saudi Gazette,
// Al Jazeera, DW, France 24, IMF, World Bank, UN News, Bank of England,
// WTO (dissemination encouraged but commercial use needs written
// permission), IOSCO (terms allow press-release reproduction but its
// feed returns HTTP 403 to scripted clients — not bypassed), CFTC (RSS
// disabled), FDIC / Reserve Bank of Australia / Eurostat / MENAFN
// (basis or feed not verified to the strict standard), BLS (permitted
// but its latest-numbers feed carries a single generic item).
//
// Coverage limits (reported to Ayman): permitted sources are official
// bodies, so headlines are regulatory/economic rather than general
// business journalism; Egypt/Saudi items appear only if a permitted
// source (currently SFDA) publishes them. No documented-permission
// Arabic global business feed was found — the Arabic bar carries SFDA
// Arabic headlines only and hides itself when there are no fresh items
// rather than showing unpermitted or stale ones. Broader coverage
// requires a licensed news API or written publisher permission; do not
// revert to Google News/Facebook/Youm7.
//
// Display: headline + source + link only. No article text, snippets or
// images. Server-side only; the browser talks solely to /api/news on
// this domain. No third-party scripts/trackers, no visitor-data
// extraction. No scraping of article pages, no paywall/robots bypass,
// no paid source or subscription.
const SOURCES = {
    en: [
        { name: 'US Federal Reserve', weight: 10, url: 'https://www.federalreserve.gov/feeds/press_all.xml',
          maxAgeDays: 14 },
        { name: 'European Central Bank', weight: 10, url: 'https://www.ecb.europa.eu/rss/press.xml',
          maxAgeDays: 14 },
        { name: 'European Commission', weight: 8, url: 'https://ec.europa.eu/commission/presscorner/api/rss?language=en',
          maxAgeDays: 10,
          require: /econom|market|trade|budget|\btax|bank|financ|energy|industr|competition|investment|\beuro\b|euro area|inflation|growth|customs|tariff|capital|billion|disburs|recovery fund/i },
        { name: 'Bank of Canada', weight: 10, url: 'https://www.bankofcanada.ca/content_type/press-releases/feed/',
          maxAgeDays: 21 },
        { name: 'HM Treasury — UK', weight: 8, url: 'https://www.gov.uk/search/news-and-communications.atom?organisations%5B%5D=hm-treasury',
          maxAgeDays: 14 },
        { name: 'US SEC', weight: 6, url: 'https://www.sec.gov/news/pressreleases.rss',
          maxAgeDays: 14 },
        { name: 'US Energy Information Administration', url: 'https://www.eia.gov/rss/todayinenergy.xml',
          maxAgeDays: 14 },
        { name: 'Bank for International Settlements', weight: 8, url: 'https://www.bis.org/doclist/all_pressrels.rss',
          maxAgeDays: 21 },
        { name: 'Statistics Canada', weight: -15, url: 'https://www150.statcan.gc.ca/n1/rss/dai-quo/0-eng.atom',
          maxAgeDays: 10,
          require: /trade|gdp|gross domestic|inflation|consumer price|labour|labor|employment|retail|manufacturing|wholesale|housing|energy statistics|exports|imports|payroll|unemployment/i },
        { name: 'SFDA — Saudi Arabia', weight: 5, url: 'https://oldsfda.sfda.gov.sa/en/news.xml',
          only: /sfda\.gov\.sa\/en\/news/i, maxAgeDays: 21 },
        { name: 'SFDA — Saudi Arabia', weight: 5, url: 'https://sfda.gov.sa/en/rss.xml',
          only: /sfda\.gov\.sa\/en\/news\//i, maxAgeDays: 21 }
    ],
    ar: [
        { name: 'الهيئة العامة للغذاء والدواء — السعودية', url: 'https://oldsfda.sfda.gov.sa/ar/news.xml',
          only: /sfda\.gov\.sa\/ar\/news/i, maxAgeDays: 21 },
        { name: 'الهيئة العامة للغذاء والدواء — السعودية', url: 'https://sfda.gov.sa/ar/rss.xml',
          only: /sfda\.gov\.sa\/ar\/news\//i, maxAgeDays: 21 }
    ]
};
// Belt-and-braces exclusions, applied to title, source and link alike.
const BLOCKED = /youm7|اليوم السابع|facebook|fb\.watch|meta\.com|news\.google|google\.com\/rss/i;
const IMPORTANT = /interest rate|policy rate|monetary policy|inflation|consumer price|fomc|federal funds|econom|market|bank|capital|regulation|tax|tariff|trade|energy|oil|gas|budget|deficit|gdp|growth|employment|jobs|bond|yield|stock|equity|ipo|approv|registration|food|drug|pharmaceutical|medical device|سعر الفائدة|السياسة النقدية|تضخم|اقتصاد|أسواق|بنوك|ضرائب|زكاة|تجارة|طاقة|تسجيل|اعتماد|غذاء|دواء|أجهزة طبية/i;
const LOW_VALUE = /interview|speech|remarks|testimony|enforcement action|charges .*fraud|fraud scheme|accounts directions|press\/inter|press\/key|factsheet|in review|finalists|challenge|appointment|appoints|step down/i;

function decodeEntities(s) {
    return String(s || '')
        .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
        .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
        .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
        .replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}
function tag(block, name) {
    const m = block.match(new RegExp('<' + name + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + name + '>', 'i'));
    return m ? decodeEntities(m[1]) : '';
}
function parseFeed(xml, src, lang, now) {
    const items = [];
    // RSS 2.0 / RSS 1.0 (RDF) items and Atom entries.
    const blocks = String(xml || '').match(/<(?:item|entry)[\s>][\s\S]*?<\/(?:item|entry)>/gi) || [];
    for (const block of blocks.slice(0, 120)) {
        const title = tag(block, 'title');
        let link = tag(block, 'link');
        if (!/^https:\/\//i.test(link)) { // Atom: <link href="..."/>
            const m = block.match(/<link[^>]*href="([^"]+)"/i);
            link = m ? decodeEntities(m[1]) : '';
        }
        const pubDate = tag(block, 'pubDate') || tag(block, 'dc:date') ||
            tag(block, 'published') || tag(block, 'updated');
        if (!title || title.length < 15 || !/^https:\/\//i.test(link)) continue;
        if (BLOCKED.test(title + ' ' + src.name + ' ' + link)) continue;
        if (src.only && !src.only.test(link)) continue;
        if (src.require && !src.require.test(title)) continue;
        // Keep each language bar in its own language.
        if (lang === 'ar' && !/[\u0600-\u06FF]/.test(title)) continue;
        if (lang === 'en' && !/[A-Za-z]{3}/.test(title)) continue;
        const t = Date.parse(pubDate);
        if (isNaN(t) || t > now + 864e5) continue;
        if (now - t > src.maxAgeDays * 864e5) continue;
        items.push({ title, link, source: src.name, weight: src.weight || 0, pubDate: new Date(t).toISOString() });
    }
    return items;
}
async function fetchSource(src, lang, now) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    try {
        const r = await fetch(src.url, { signal: ctrl.signal,
            headers: { 'User-Agent': 'StandardWise-NewsBar/4.0 (+https://www.standardwise-cpa.com; info@standardwise-cpa.com)',
                       'Accept': 'application/rss+xml, application/atom+xml, application/xml, text/xml' } });
        if (!r.ok) return [];
        return parseFeed(await r.text(), src, lang, now);
    } catch { return []; } finally { clearTimeout(timer); }
}
function score(it, now) {
    const ageH = Math.max(0, (now - Date.parse(it.pubDate)) / 36e5);
    let s = Math.max(0, 120 - ageH / 2); // fresher ranks higher
    if (ageH <= 24) s += 60; else if (ageH <= 72) s += 30; else if (ageH <= 168) s += 10;
    s += Math.min((it.title.match(new RegExp(IMPORTANT.source, 'gi')) || []).length, 4) * 10;
    s += it.weight || 0;
    if (LOW_VALUE.test(it.title + ' ' + it.link)) s -= 35;
    return s;
}
export default async function handler(req, res) {
    const lang = (req.query && req.query.lang) === 'ar' ? 'ar' : 'en';
    let items = [];
    try {
        const now = Date.now();
        // Best few per source, then rank together: no single prolific
        // source can flood the bar, and stale items never fill it.
        const perSource = (await Promise.all(SOURCES[lang].map(s => fetchSource(s, lang, now))))
            .map(list => list.sort((a, b) => score(b, now) - score(a, now)).slice(0, 3));
        const seen = new Set(); const merged = [];
        for (const list of perSource) for (const it of list) {
            const key = it.title.toLowerCase().replace(/[^a-z0-9\u0600-\u06FF]+/g, ' ').trim();
            if (seen.has(key)) continue;
            seen.add(key); merged.push(it);
        }
        items = merged.sort((a, b) => score(b, now) - score(a, now)).slice(0, 12)
            .map(({ weight, ...rest }) => rest);
    } catch { items = []; }
    // Refresh through the day; stale-while-revalidate keeps the bar
    // populated if a source is briefly unreachable.
    res.setHeader('Cache-Control', 's-maxage=10800, stale-while-revalidate=86400');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.status(200).json({ lang, updated: new Date().toISOString(), items });
}
