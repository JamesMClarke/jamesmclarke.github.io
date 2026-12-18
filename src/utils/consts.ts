// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

import { getEntry } from 'astro:content';

/**
 * Fallback author name, used wherever `site.author.name` is missing or empty
 * (page titles, the RSS link title, the site description below).
 */
export const SITE_AUTHOR_FALLBACK = 'James M. Clarke';

/**
 * Site-wide meta description: used on the homepage, and as the fallback for
 * any page that does not pass its own `description` to BaseLayout. Keep it
 * under ~160 characters so search engines and link previews don't truncate it.
 */
export const SITE_DESCRIPTION =
	`${SITE_AUTHOR_FALLBACK} — Junior Security Engineer at ITV, with a PhD on the privacy and accessibility of the web for blind and low-vision users.`;

export async function getSite() {
	// Try to read the `site` entry and fallback to constants
	const author = await getEntry('site', 'author');
	const social = await getEntry('site', 'social');
	return {
		author: author?.data,
		social: social?.data,
		description: SITE_DESCRIPTION,
	};
}
