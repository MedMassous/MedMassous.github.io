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

const translationKeys = [...new Set([...html.matchAll(/data-i18n=["']([^"']+)["']/g)].map((match) => match[1]))];
const missingTranslations = translationKeys.filter((key) => (js.match(new RegExp("'" + key.replace(/[.*+?^$\{\}()|[\]\\\\]/g, '\\\\check(/new Function|eval\s*\(/.test(js) === false, 'No dynamic code evaluation');') + "'\\s*:", 'g')) || []).length < 2);
check(missingTranslations.length === 0, missingTranslations.length ? 'All language keys exist in French and Arabic: ' + missingTranslations.join(', ') : 'All visible translated elements have French and Arabic strings');

const unsafeExternalLinks = [...html.matchAll(/<a\\b[^>]*target=["']_blank["'][^>]*>/gi)].map((match) => match[0]).filter((tag) => !/rel=["'][^"']*(?:noopener|noreferrer)/i.test(tag));
check(unsafeExternalLinks.length === 0, unsafeExternalLinks.length ? 'External new-tab links use safe rel attributes' : 'External new-tab links use safe rel attributes');

const rootBlock = css.match(/:root\\s*\\{([^}]+)\\}/i)?.[1] || '';
const bg = rootBlock.match(/--bg:(#[0-9a-f]{6})/i)?.[1];
const muted = rootBlock.match(/--muted:(#[0-9a-f]{6})/i)?.[1];
const luminance = (hex) => { const values = hex.match(/[0-9a-f]{2}/gi).map((part) => parseInt(part, 16) / 255).map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4); return 0.2126 * values[0] + 0.7152 * values[1] + 0.0722 * values[2]; };
const contrast = bg && muted ? (Math.max(luminance(bg), luminance(muted)) + 0.05) / (Math.min(luminance(bg), luminance(muted)) + 0.05) : 0;
check(contrast >= 4.5, 'Muted text contrast reaches WCAG AA (4.5:1)');

if (fail.length) {
  console.error('\nValidation failed:');
  for (const message of fail) console.error('✗ ' + message);
  process.exitCode = 1;
} else {
  console.log('\nPortfolio validation passed.');
}
