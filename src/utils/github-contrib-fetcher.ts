/**
 * Fetches raw contribution data from GitHub's .contribs endpoint
 *
 * @param username - GitHub username to fetch contributions for
 * @param timeoutMs - Request timeout in milliseconds (default: 10000)
 * @returns Raw response object from the .contribs endpoint
 * @throws Error if the request fails, times out, or returns an error status
 */
export async function fetchGitHubContribs(
	username: string,
	timeoutMs: number = 10000
): Promise<any> {
	const url = `https://github.com/${username}.contribs`;
	const controller = new AbortController();
	const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

	try {
		const response = await fetch(url, {
			signal: controller.signal,
			headers: {
				'User-Agent': 'Mona-Mayhem/1.0 (+https://github.com/BoshithaMGunarathna/my-mona-mayhem)'
			}
		});

		// Handle HTTP error statuses
		if (!response.ok) {
			let errorMessage = `GitHub returned ${response.status}`;
			if (response.status === 404) {
				errorMessage = `User "${username}" not found on GitHub`;
			} else if (response.status === 429) {
				errorMessage = 'GitHub rate limit exceeded';
			} else if (response.status >= 500) {
				errorMessage = 'GitHub server error';
			}

			const error = new Error(errorMessage);
			(error as any).status = response.status;
			throw error;
		}

		// Parse and return response
		const data = await response.json();
		return data;
	} catch (error) {
		// Re-throw known error types with status
		if (error instanceof Error) {
			if (error.name === 'AbortError') {
				const timeoutError = new Error(`Request timeout (${timeoutMs}ms)`);
				(timeoutError as any).status = 504;
				throw timeoutError;
			}
			throw error;
		}

		// Unknown error
		const unknownError = new Error('Unknown error fetching GitHub data');
		(unknownError as any).status = 500;
		throw unknownError;
	} finally {
		clearTimeout(timeoutId);
	}
}
