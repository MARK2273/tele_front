import { MONTHS } from '@/constants/CommonConstant.ts';
import _ from 'lodash';

/**
 * Compares two arrays of strings and returns the items that were added and removed.
 *
 * @param current - The current array of items (e.g., after an update).
 * @param previous - The previous array of items (e.g., before an update).
 * @returns An object containing:
 *   - new: items present in 'current' but not in 'previous' (added items)
 *   - deleted: items present in 'previous' but not in 'current' (removed items)
 */
export const getAddedAndRemovedItems = (
  current: string[] = [],
  previous: string[] = []
) => ({
  new: _.difference(current, previous),
  deleted: _.difference(previous, current),
});

type WorkDurationParams = {
  start_year: number;
  start_month: number; // 1-12
  end_year?: number;
  end_month?: number;
};

export const getWorkedDuration = (
  input: WorkDurationParams[] | WorkDurationParams
): string => {
  const roles = Array.isArray(input) ? input : [input];

  if (!roles.length) return 'No experience';

  const startDates = roles.map(
    ({ start_year, start_month }) => new Date(start_year, start_month - 1)
  );

  const endDates = roles.map(
    ({ end_year, end_month }) =>
      end_year && end_month ? new Date(end_year, end_month - 1) : new Date() // Currently working
  );

  const earliestStart = new Date(
    Math.min(...startDates.map((d) => d.getTime()))
  );
  const latestEnd = new Date(Math.max(...endDates.map((d) => d.getTime())));

  let years = latestEnd.getFullYear() - earliestStart.getFullYear();
  let months = latestEnd.getMonth() - earliestStart.getMonth();

  if (months < 0) {
    years--;
    months += 12;
  }

  const parts = [];
  if (years > 0) parts.push(`${years} year${years > 1 ? 's' : ''}`);
  if (months > 0) parts.push(`${months} month${months > 1 ? 's' : ''}`);

  return parts.length ? parts.join(' ') : 'Less than a month';
};

export const getMonthNameByMonthNumber = (index: number) => {
  return MONTHS.find((month) => month.value === index)?.label;
};
