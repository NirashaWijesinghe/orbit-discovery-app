import { formatDate, formatRelativeTime } from '../src/utils/dateUtils';

describe('Date Utilities', () => {
  describe('formatDate', () => {
    it('should format a valid ISO timestamp to readable date', () => {
      const iso = '2026-11-21T06:00:35Z';
      const formatted = formatDate(iso);
      expect(formatted).toContain('2026');
      expect(formatted).toContain('Nov');
    });

    it('should return empty string for undefined or empty date', () => {
      expect(formatDate(undefined)).toBe('');
      expect(formatDate('')).toBe('');
    });

    it('should return empty string for invalid date string', () => {
      expect(formatDate('invalid-date')).toBe('');
    });
  });

  describe('formatRelativeTime', () => {
    it('should return "Just now" for dates within the last minute', () => {
      const now = new Date().toISOString();
      expect(formatRelativeTime(now)).toBe('Just now');
    });

    it('should return empty string for undefined input', () => {
      expect(formatRelativeTime(undefined)).toBe('');
    });
  });
});
