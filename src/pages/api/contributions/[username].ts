import type { APIRoute } from 'astro';
import { fetchGitHubContribs } from '../../../utils/github-contrib-fetcher';
import { normalizeContributions } from '../../../utils/github-transform';
import type { ContributionData, ErrorResponse } from '../../../types/contributions';

export const prerender = false;

/**
 * GET /api/contributions/[username]
 *
 * Fetches GitHub contribution data for the specified username by proxying
 * to the GitHub .contribs endpoint. Returns normalized contribution data
 * or an appropriate error response.
 *
 * Query params:
 *   - (none currently)
 *
 * Response (200):
 *   { username, totalContributions, contributionsByDay, longestStreak, currentStreak }
 *
 * Response (error):
 *   { error: string, status: number, details?: string }
 */
export const GET: APIRoute = async ({ params }): Promise<Response> => {
	try {
		// Extract and validate username parameter
		const username = params.username?.trim();

		if (!username) {
			return createErrorResponse(
				'Missing username parameter',
				400,
				'Provide a GitHub username in the URL path'
			);
		}

		// Validate username format: alphanumeric, hyphens, underscores, 1-39 chars
		if (!/^[a-zA-Z0-9_-]{1,39}$/.test(username)) {
			return createErrorResponse(
				'Invalid username format',
				400,
				'GitHub usernames contain only letters, numbers, hyphens, and underscores'
			);
		}

		// Fetch raw contribution data from GitHub
		let rawData: any;
		try {
			rawData = await fetchGitHubContribs(username);
		} catch (error) {
			const err = error as any;
			const status = err.status || 502;
			const message = err.message || 'Failed to fetch from GitHub';

			if (status === 404) {
				return createErrorResponse('GitHub user not found', 404, message);
			} else if (status === 429) {
				return createErrorResponse('GitHub rate limit exceeded', 429, message);
			} else if (status === 504) {
				return createErrorResponse('GitHub request timeout', 504, message);
			} else if (status >= 500) {
				return createErrorResponse('GitHub server error', 502, message);
			} else {
				return createErrorResponse('Failed to fetch from GitHub', 502, message);
			}
		}

		// Normalize and transform the response
		let contributionData: ContributionData;
		try {
			contributionData = normalizeContributions(username, rawData);
		} catch (error) {
			const message = error instanceof Error ? error.message : 'Unknown error';
			return createErrorResponse(
				'Invalid response from GitHub',
				502,
				`Failed to parse contribution data: ${message}`
			);
		}

		// Return normalized data with cache headers
		return new Response(JSON.stringify(contributionData), {
			status: 200,
			headers: {
				'Content-Type': 'application/json',
				'Cache-Control': 'public, max-age=120' // 2 minutes
			}
		});
	} catch (error) {
		// Catch-all for unexpected errors
		const message = error instanceof Error ? error.message : 'Unknown error';
		return createErrorResponse(
			'Internal server error',
			500,
			`Unexpected error: ${message}`
		);
	}
};

/**
 * Helper to create consistent error response format
 */
function createErrorResponse(
	error: string,
	status: number,
	details?: string
): Response {
	const body: ErrorResponse = { error, status };
	if (details) {
		body.details = details;
	}

	return new Response(JSON.stringify(body), {
		status,
		headers: {
			'Content-Type': 'application/json'
		}
	});
}
