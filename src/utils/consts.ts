// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

import { getEntry } from 'astro:content';

/**
 * Fallback author name. getSite() substitutes it whenever `author.name` in
 * src/site-config.yml is missing or empty, so every consumer of
 * `site.author.name` (page titles, og:site_name, the RSS feed and its <link>
 * title) gets it automatically. It also starts the site description below.
 */
export const SITE_AUTHOR_FALLBACK = 'James M. Clarke';

/**
 * Site-wide meta description: used on the homepage, and as the fallback for
 * any page that does not pass its own `description` to BaseLayout. Keep it
 * under ~160 characters so search engines and link previews don't truncate it.
 */
export const SITE_DESCRIPTION =
	`${SITE_AUTHOR_FALLBACK} — Junior Security Engineer at ITV, with a PhD on the privacy and accessibility of the web for blind and low-vision users.`;

/** Shape of the `author` entry in src/site-config.yml (all optional there). */
export interface SiteAuthor {
	name: string;
	role?: string;
	bio?: string;
	location?: string;
	organization?: string;
	organization_url?: string;
}

export interface SiteSocialLink {
	id: string;
	label: string;
	href: string;
}

/** True for a plain (non-array) object, i.e. something we can read keys from. */
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** The trimmed string if `value` is a non-blank string, otherwise undefined. */
function nonEmptyString(value: unknown): string | undefined {
	return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

export async function getSite() {
	// Read the `site` entries from src/site-config.yml. The `site` collection
	// has no schema, so validate here rather than trusting a cast: `author` is
	// always an object with a non-empty `name`, optional fields are strings or
	// undefined, and `social` is always an array of well-formed links. Callers
	// can then use `site.author.name` and `site.social` without `?.` or their
	// own fallbacks.
	const authorEntry = await getEntry('site', 'author');
	const socialEntry = await getEntry('site', 'social');
	const authorData: Record<string, unknown> = isRecord(authorEntry?.data) ? authorEntry.data : {};
	const author: SiteAuthor = {
		name: nonEmptyString(authorData.name) ?? SITE_AUTHOR_FALLBACK,
		role: nonEmptyString(authorData.role),
		bio: nonEmptyString(authorData.bio),
		location: nonEmptyString(authorData.location),
		organization: nonEmptyString(authorData.organization),
		organization_url: nonEmptyString(authorData.organization_url),
	};
	const socialData: unknown = socialEntry?.data;
	const social: SiteSocialLink[] = Array.isArray(socialData)
		? socialData.filter(
				(link): link is SiteSocialLink =>
					isRecord(link) &&
					nonEmptyString(link.id) !== undefined &&
					nonEmptyString(link.label) !== undefined &&
					nonEmptyString(link.href) !== undefined,
			)
		: [];
	return {
		author,
		social,
		description: SITE_DESCRIPTION,
	};
}

/**
 * Builds a page's <title>: "<Page> · <Site name>", or just the site name when
 * there is no page title (the homepage). Used once, in BaseLayout, so pages
 * pass only their own title and the suffix can never be doubled.
 */
export const TITLE_SEPARATOR = ' · ';
export function formatPageTitle(pageTitle: string | undefined, siteName: string): string {
	const trimmed = pageTitle?.trim();
	return trimmed ? `${trimmed}${TITLE_SEPARATOR}${siteName}` : siteName;
}
