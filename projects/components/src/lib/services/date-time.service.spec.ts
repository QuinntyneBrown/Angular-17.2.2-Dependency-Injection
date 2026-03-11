import { DateTimeService } from './date-time.service';

describe('DateTimeService', () => {
  let service: DateTimeService;

  beforeEach(() => {
    service = new DateTimeService();
  });

  it('should return current date from now()', () => {
    const before = Date.now();
    const now = service.now();
    const after = Date.now();
    expect(now.getTime()).toBeGreaterThanOrEqual(before);
    expect(now.getTime()).toBeLessThanOrEqual(after);
  });

  it('should calculate positive time difference', () => {
    const future = new Date(Date.now() + 10000);
    const diff = service.getTimeDifferenceMs(future);
    expect(diff).toBeGreaterThan(0);
  });

  it('should calculate negative time difference for past date', () => {
    const past = new Date(Date.now() - 10000);
    const diff = service.getTimeDifferenceMs(past);
    expect(diff).toBeLessThan(0);
  });

  it('should format duration correctly', () => {
    const ms = (2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000;
    const result = service.formatDuration(ms);
    expect(result.days).toBe(2);
    expect(result.hours).toBe(3);
    expect(result.minutes).toBe(4);
    expect(result.seconds).toBe(5);
  });

  it('should return zeros for negative ms', () => {
    const result = service.formatDuration(-1000);
    expect(result.days).toBe(0);
    expect(result.hours).toBe(0);
    expect(result.minutes).toBe(0);
    expect(result.seconds).toBe(0);
  });
});
