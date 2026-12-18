import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const fail = [];
const pass = (message) => console.log('✓ ' + message);
const check = (condition, message) => condition ? pass(message) : fail.push(message);

const html = readFileSync('index.html', 'utf8');
const css = readFileSync('styles.css', 'utf8');
const js = readFileSync('script.js', 'utf8');

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
check(duplicateIds.length === 0, duplicateIds.length ? 'No duplicate HTML IDs: ' + duplicateIds.join(', ') : 'HTML IDs are unique');

const targets = new Set(ids);
const fragments = [...html.matchAll(/\bhref=["']#([^"']+)["']/g)].map((match) => match[1]);
const missingFragments = [...new Set(fragments.filter((id) => !targets.has(id)))];
check(missingFragments.length === 0, missingFragments.length ? 'All fragment links resolve: ' + missingFragments.join(', ') : 'All in-page links resolve');

const localRefs = [...html.matchAll(/\b(?:href|src)=["']([^"']+)["']/g)].map((match) => match[1])
  .filter((value) => value && !/^(?:https?:|mailto:|tel:|data:|javascript:|#)/i.test(value));
const missingFiles = [...new Set(localRefs.map((value) => value.split(/[?#]/)[0]).filter(Boolean).filter((value) => !existsSync(resolve(value))))];
check(missingFiles.length === 0, missingFiles.length ? 'Local assets exist: ' + missingFiles.join(', ') : 'All local assets exist');

check((html.match(/<h1\b/gi) || []).length === 1, 'Exactly one primary page heading');
check(/<title>[^<]{10,}<\/title>/i.test(html), 'Document title is present');
check(/name=["']description["']\s+content=["'][^"']{50,}/i.test(html), 'SEO description is present');
check(/name=["']viewport["']/i.test(html), 'Responsive viewport metadata is present');
check(existsSync(resolve('robots.txt')) && existsSync(resolve('sitemap.xml')), 'Crawler instructions and XML sitemap exist');
check(/id=["']main-content["']/.test(html) && /class=["']skip-link["']/.test(html), 'Skip link and main landmark are present');
check(/aria-modal=["']true["']/.test(html) && /role=["']dialog["']/.test(html), 'Command palette has dialog semantics');
check(/Mohamed_Massous_Resume\.pdf/.test(html) && existsSync(resolve('Mohamed_Massous_Resume.pdf')), 'CV download target exists');
check(/prefers-reduced-motion/.test(css), 'Reduced-motion styles are present');
check(/focus-visible/.test(css), 'Visible keyboard focus styles are present');
check((css.match(/{/g) || []).length === (css.match(/}/g) || []).length, 'CSS braces are balanced');
check(!/\son(?:click|load|error|submit)=/i.test(html), 'No inline event-handler attributes');
check(/aria-expanded/.test(html) && /setAttribute\('aria-expanded'/.test(js), 'Mobile menu exposes its expanded state');
check(/ArrowDown/.test(js) && /ArrowUp/.test(js) && /command-search/.test(js), 'Command palette supports arrow-key navigation');
check(/new Function|eval\s*\(/.test(js) === false, 'No dynamic code evaluation');

if (fail.length) {
  console.error('\nValidation failed:');
  for (const message of fail) console.error('✗ ' + message);
  process.exitCode = 1;
} else {
  console.log('\nPortfolio validation passed.');
}
