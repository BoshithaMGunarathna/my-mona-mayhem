/**
 * Daily contribution count for a specific date
 */
export interface DailyContribution {
	/** ISO date string (YYYY-MM-DD) */
	date: string;
	/** Number of contributions on this date */
	count: number;
}

/**
 * Normalized GitHub contribution data for a user
 */
export interface ContributionData {
	/** GitHub username */
	username: string;
	/** Total number of contributions (typically in the last year) */
	totalContributions: number;
	/** Array of daily contributions, sorted by date ascending */
	contributionsByDay: DailyContribution[];
	/** Length of the longest contribution streak (consecutive days with ≥1 contribution) */
	longestStreak: number;
	/** Length of the current/ongoing contribution streak */
	currentStreak: number;
}

/**
 * Error response structure for API errors
 */
export interface ErrorResponse {
	error: string;
	status: number;
	details?: string;
}

/**
 * Type guard to check if a value is a ContributionData object
 */
export function isContributionData(value: unknown): value is ContributionData {
	return (
		typeof value === 'object' &&
		value !== null &&
		'username' in value &&
		'totalContributions' in value &&
		'contributionsByDay' in value &&
		'longestStreak' in value &&
		'currentStreak' in value
	);
}
