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
