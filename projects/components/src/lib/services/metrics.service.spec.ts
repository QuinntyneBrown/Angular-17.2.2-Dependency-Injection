import { MetricsService } from './metrics.service';
import { Launch } from './launch-data.service';

describe('MetricsService', () => {
  let service: MetricsService;

  beforeEach(() => {
    const mockLaunchDataService = { getLaunches: jest.fn() } as any;
    service = new MetricsService(mockLaunchDataService);
  });

  it('should calculate metrics correctly', () => {
    const launches: Launch[] = [
      { id: '1', name: 'Launch 1', success: true, upcoming: false } as any,
      { id: '2', name: 'Launch 2', success: true, upcoming: false } as any,
      { id: '3', name: 'Launch 3', success: false, upcoming: false } as any,
      { id: '4', name: 'Launch 4', success: null, upcoming: true } as any,
    ];
    const metrics = service.calculateMetrics(launches);
    expect(metrics.totalLaunches).toBe(4);
    expect(metrics.successfulLaunches).toBe(2);
    expect(metrics.failedLaunches).toBe(1);
    expect(metrics.upcomingLaunches).toBe(1);
    expect(metrics.successRate).toBe(67);
  });

  it('should handle empty launches', () => {
    const metrics = service.calculateMetrics([]);
    expect(metrics.totalLaunches).toBe(0);
    expect(metrics.successRate).toBe(0);
  });
});
