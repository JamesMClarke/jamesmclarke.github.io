import { slugify } from './slugify';

/**
 * Display labels for blog tags, keyed by tag slug (the same slug used in the
 * /tags/<slug>/ URL). Tags are stored in post frontmatter as slugs such as
 * "assistive-technologies"; this map turns them into readable, sentence-case
 * labels. Only the display text changes: URLs and slugs are untouched.
 *
 * Add an entry here when a new tag needs a label the fallback can't produce
 * (e.g. an acronym written in lower case, or a proper noun).
 */
const TAG_LABELS: Record<string, string> = {
	'assistive-technologies': 'Assistive technologies',
	'cookie-notices': 'Cookie notices',
	fosad: 'FOSAD',
	poster: 'Poster',
	'summer-school': 'Summer school',
	'visual-impairment': 'Visual impairment',
};

/**
 * Fallback for tags not in TAG_LABELS: hyphens/underscores become spaces and
 * the result is sentence-cased. Words written entirely in capitals in the
 * frontmatter (e.g. "FOSAD", "NVDA") are treated as acronyms and kept as is.
 */
function fallbackLabel(tag: string): string {
	const words = tag
		.trim()
		.split(/[\s_-]+/)
		.filter(Boolean)
		.map((word) => (word.length > 1 && word === word.toUpperCase() && /[A-Z]/.test(word) ? word : word.toLowerCase()));
	const label = words.join(' ');
	return label.charAt(0).toUpperCase() + label.slice(1);
}

/** Human-readable label for a tag, given either its raw frontmatter value or its slug. */
export function tagLabel(tag: string): string {
	return TAG_LABELS[slugify(tag)] ?? fallbackLabel(tag);
}
