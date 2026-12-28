// SPDX-License-Identifier: MIT
/** Formats a post's date. In UTC, so that the server and every browser agree. */
export default function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
