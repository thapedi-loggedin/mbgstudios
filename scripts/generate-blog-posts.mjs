import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

const posts = [
  ['podcast-recording-kit-mics-interfaces', 'Our Podcast Recording Kit: Mics, Interfaces, and Why They Matter', 'Equipment', '2024-02-12', 'Clean dialogue starts with the right chain from microphone to recorder.', 'podcast kit'],
  ['room-treatment-budget-south-africa', 'Room Treatment on a Budget: Making a South African Space Sound Studio-Ready', 'Equipment', '2024-03-05', 'Hard floors and glass are common in SA offices—we share practical fixes.', 'room treatment'],
  ['headphones-monitors-on-set-audio-checks', 'Headphones, Monitors, and On-Set Audio Checks We Never Skip', 'Equipment', '2024-04-18', 'Monitoring catches problems before you leave the location.', 'monitoring'],
  ['cameras-construction-progress-site-conditions', 'Cameras We Trust for Construction Progress and Harsh Site Conditions', 'Equipment', '2024-05-22', 'Dust, glare, and tight timelines demand reliable bodies and workflows.', 'cameras construction'],
  ['lenses-events-interiors-low-light-sa', 'Lenses for Events, Interiors, and Low-Light South African Venues', 'Equipment', '2024-06-14', 'Focal length and aperture choices for dim halls and bright exteriors.', 'lenses'],
  ['gimbals-tripods-stabilisation-site-events', 'Gimbals, Tripods, and Stabilisation: When Each Tool Wins on Site or at an Event', 'Equipment', '2024-07-09', 'Support gear depends on space, safety, and how fast things move.', 'stabilisation'],
  ['monthly-construction-progress-shoot-schedule', 'Monthly Construction Progress Shoots: A Schedule That Stakeholders Actually Use', 'Construction', '2024-08-02', 'Consistent dates and angles make month-on-month comparisons meaningful.', 'progress schedule'],
  ['construction-site-15-shot-framework', 'The 15-Shot Framework: What We Capture on Every Site Visit', 'Construction', '2024-09-11', 'A core set of wide, detail, and context frames tells the full build story.', '15 shot framework'],
  ['construction-site-safety-ppe-access-sa', 'Safety, PPE, and Site Access: How We Work on Active Builds in South Africa', 'Construction', '2024-10-03', 'Inductions, hazard zones, and coordination with site teams keep shoots safe.', 'site safety'],
  ['construction-progress-media-investor-updates', 'Turning Progress Media into Investor and Client Updates', 'Construction', '2024-11-20', 'Sequence, captions, and milestone labels persuade stakeholders.', 'investor updates'],
  ['start-business-podcast-south-africa-costs', 'Starting a Business Podcast in South Africa: Costs, Space, and Realistic Timelines', 'Podcasting', '2024-12-06', 'From first episode to distribution—a lean SA-friendly setup map.', 'start podcast'],
  ['podcast-recording-load-shedding-backup-power', 'Load Shedding and Backup Power: Recording Podcasts Without Losing a Session', 'Podcasting', '2025-01-15', 'UPS, scheduling, and cloud backup when the grid drops out.', 'load shedding'],
  ['south-africa-podcast-hosting-platforms', 'Where South African Podcasts Should Live: Hosting, RSS, and Platform Choices', 'Podcasting', '2025-02-08', 'RSS ownership and repurposing for video without starting over.', 'hosting'],
  ['why-two-engineer-brothers-built-mbg-studios', 'Why Two Engineer-Brothers Built MBG Studios', 'About MBG', '2025-02-28', 'Engineering discipline and multimedia creativity in one service.', 'engineer brothers'],
  ['construction-background-changed-how-we-shoot', 'Fifteen Years in Construction Changed How We Frame Every Project', 'About MBG', '2025-03-12', 'Site experience means fewer reshoots and clearer progress docs.', 'construction background'],
  ['studio-precision-on-site-hybrid-workflow', 'Studio Precision Meets On-Site Reality: Our Hybrid Workflow', 'About MBG', '2025-03-28', 'One team moves between controlled studios and unpredictable locations.', 'hybrid workflow'],
  ['choose-photographer-videographer-sa-event', 'How to Choose a Photographer or Videographer for Your South African Event', 'Client Guides', '2025-04-05', 'Budget, style, deliverables, and usage rights before the deposit.', 'choose vendor'],
  ['construction-progress-package-whats-included', "What's Inside a Construction Progress Package (and What You're Paying For)", 'Client Guides', '2025-04-12', 'Visit frequency, file counts, and organisation for PM tools.', 'progress package'],
  ['photography-vs-videography-which-to-hire', 'Photography vs Videography: Which Do You Need for Your Brief?', 'Client Guides', '2025-04-18', 'Match format to goal—documentation, marketing, or internal comms.', 'photo vs video'],
  ['client-brief-checklist-shoot-day', 'The Client Brief Checklist: Information That Saves Time and Money on Shoot Day', 'Client Guides', '2025-04-22', 'Location access, brand guidelines, and delivery specs in one brief.', 'client brief'],
];

function body(title, topic) {
  return [
    `${title} is a topic we discuss often with clients across South Africa—from Johannesburg corporate launches to Cape Town site walks and podcast sessions in home offices.`,
    '## Why it matters for your project',
    `Whether you are documenting construction progress, covering an event, or launching a show, ${topic} decisions affect cost, timeline, and how usable your deliverables are for stakeholders and marketing teams.`,
    '## What we do at MBG Studios',
    'As two engineer-brothers with over fifteen years in construction and a studio practice built for events and multimedia, we combine technical rigour with storytelling. We choose gear and workflows that survive load shedding, dust, tight access, and demanding review cycles.',
    '## Practical takeaways',
    'Plan early: align on deliverable format, aspect ratios, and where files will live. Brief your team on site access and key shots. If you are comparing vendors, ask for sample work in conditions similar to yours—not only studio-perfect reels.',
    '## Working with us',
    'If you want a partner who speaks contractor, PM, and marketing language, reach out via our booking enquiry. We will recommend a package—photography, video, or both—that fits your brief without overselling gear or shoot days you do not need.',
  ].join('\n\n');
}

const lines = [];
lines.push('export type BlogCategory =');
lines.push('  | "Equipment"');
lines.push('  | "Construction"');
lines.push('  | "Podcasting"');
lines.push('  | "About MBG"');
lines.push('  | "Client Guides";');
lines.push('');
lines.push('export type BlogPost = {');
lines.push('  slug: string;');
lines.push('  title: string;');
lines.push('  category: BlogCategory;');
lines.push('  excerpt: string;');
lines.push('  publishedAt: string;');
lines.push('  body: string;');
lines.push('};');
lines.push('');
lines.push('export const blogPosts: BlogPost[] = [');

for (const [slug, title, category, date, excerpt, topic] of posts) {
  lines.push('  {');
  lines.push(`    slug: ${JSON.stringify(slug)},`);
  lines.push(`    title: ${JSON.stringify(title)},`);
  lines.push(`    category: ${JSON.stringify(category)},`);
  lines.push(`    excerpt: ${JSON.stringify(excerpt)},`);
  lines.push(`    publishedAt: ${JSON.stringify(date)},`);
  lines.push(`    body: ${JSON.stringify(body(title, topic))},`);
  lines.push('  },');
}
lines.push('];');
lines.push('');
lines.push('export function getPostBySlug(slug: string): BlogPost | undefined {');
lines.push('  return blogPosts.find((p) => p.slug === slug);');
lines.push('}');

const dir = path.join(root, 'lib', 'blog');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'posts.ts'), lines.join('\n'));
console.log('wrote', posts.length, 'posts');
