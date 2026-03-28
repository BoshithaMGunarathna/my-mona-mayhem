import type { ContributionData, DailyContribution } from '../types/contributions';

/**
 * Transforms raw GitHub .contribs endpoint response into normalized ContributionData
 *
 * The GitHub .contribs endpoint returns contribution data in the format:
 * { total_contributions, weeks: [{ first_day, contribution_days: [{ weekday, count }, ...] }, ...] }
 *
 * @param username - GitHub username (used in normalized response)
 * @param rawResponse - Raw JSON response from GitHub .contribs endpoint
 * @returns Normalized ContributionData object
 * @throws Error if response is malformed or missing required fields
 */
export function normalizeContributions(
	username: string,
	rawResponse: any
): ContributionData {
	if (!rawResponse || typeof rawResponse !== 'object') {
		throw new Error('Invalid response format: expected object');
	}

	const totalContributions = Number(rawResponse.total_contributions);
	if (isNaN(totalContributions) || totalContributions < 0) {
		throw new Error('Invalid total_contributions: not a valid number');
	}

	// Parse weeks structure into daily contributions
	const normalizedByDay: DailyContribution[] = [];

	if (!Array.isArray(rawResponse.weeks)) {
		throw new Error('Invalid response format: weeks must be an array');
	}

	for (const week of rawResponse.weeks) {
		if (!week.first_day) {
			throw new Error('Invalid week structure: missing first_day');
		}

		if (!Array.isArray(week.contribution_days)) {
			throw new Error('Invalid week structure: contribution_days must be an array');
		}

		const firstDay = new Date(week.first_day);
		if (isNaN(firstDay.getTime())) {
			throw new Error(`Invalid date format: ${week.first_day}`);
		}

		// Process each day in the week
		for (const day of week.contribution_days) {
			const weekday = Number(day.weekday);
			const count = Number(day.count);

			if (isNaN(weekday) || weekday < 0 || weekday > 6) {
				throw new Error(`Invalid weekday: ${day.weekday}`);
			}

			if (isNaN(count) || count < 0) {
				throw new Error(`Invalid contribution count: ${day.count}`);
			}

			// Calculate the date: first_day + weekday offset
			const date = new Date(firstDay);
			date.setDate(date.getDate() + weekday);

			// Format as YYYY-MM-DD
			const dateStr = date.toISOString().split('T')[0];

			normalizedByDay.push({ date: dateStr, count });
		}
	}

	// Sort by date ascending
	normalizedByDay.sort((a, b) => a.date.localeCompare(b.date));

	// Calculate streaks
	const { longestStreak, currentStreak } = calculateStreaks(normalizedByDay);

	return {
		username,
		totalContributions,
		contributionsByDay: normalizedByDay,
		longestStreak,
		currentStreak
	};
}

/**
 * Calculates longest and current contribution streaks
 * A streak is a consecutive sequence of days with at least 1 contribution
 *
 * @param contributions - Sorted array of daily contributions
 * @returns Object with longestStreak and currentStreak lengths
 */
function calculateStreaks(
	contributions: DailyContribution[]
): { longestStreak: number; currentStreak: number } {
	if (contributions.length === 0) {
		return { longestStreak: 0, currentStreak: 0 };
	}

	let longestStreak = 0;
	let currentStreak = 0;
	let tempStreak = 0;
	let lastDate: Date | null = null;

	for (const contrib of contributions) {
		const currentDate = new Date(contrib.date);
		const hasContribution = contrib.count > 0;

		if (hasContribution) {
			if (lastDate === null) {
				// Start new streak
				tempStreak = 1;
			} else {
				// Check if consecutive (within 1 day)
				const daysDiff = Math.floor(
					(currentDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24)
				);
				if (daysDiff === 1) {
					tempStreak++;
				} else {
					// Gap in streak, reset
					tempStreak = 1;
				}
			}

			longestStreak = Math.max(longestStreak, tempStreak);
			lastDate = currentDate;
		} else {
			// No contribution on this day, streak is broken
			tempStreak = 0;
		}
	}

	// Current streak is the streak that includes the most recent date
	const today = new Date();
	today.setHours(0, 0, 0, 0);
	const lastContribution = new Date(contributions[contributions.length - 1].date);

	// Include today in streak if last contribution was today or yesterday
	const daysSinceLastContrib = Math.floor(
		(today.getTime() - lastContribution.getTime()) / (1000 * 60 * 60 * 24)
	);

	if (daysSinceLastContrib <= 1) {
		// Recalculate current streak (from the end backward)
		currentStreak = 0;
		for (let i = contributions.length - 1; i >= 0; i--) {
			if (contributions[i].count > 0) {
				currentStreak++;
				// Check if this connects to the next (previous in iteration)
				if (i > 0) {
					const nextDate = new Date(contributions[i - 1].date);
					const currentDate = new Date(contributions[i].date);
					const daysDiff = Math.floor(
						(currentDate.getTime() - nextDate.getTime()) / (1000 * 60 * 60 * 24)
					);
					if (daysDiff !== 1) {
						break;
					}
				}
			} else {
				break;
			}
		}
	} else {
		currentStreak = 0;
	}

	return { longestStreak, currentStreak };
}
