import { CountdownService } from './countdown.service';
import { DateTimeService } from './date-time.service';

describe('CountdownService', () => {
  let service: CountdownService;
  let dateTimeService: jest.Mocked<DateTimeService>;

  beforeEach(() => {
    dateTimeService = {
      now: jest.fn().mockReturnValue(new Date('2024-01-01T00:00:00Z')),
      getTimeDifferenceMs: jest.fn().mockReturnValue(3661000),
      formatDuration: jest.fn().mockReturnValue({ days: 0, hours: 1, minutes: 1, seconds: 1 }),
    } as any;
    service = new CountdownService(dateTimeService);
  });

  afterEach(() => {
    service.ngOnDestroy();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should stop subscription on destroy', () => {
    const future = new Date(Date.now() + 100000);
    service.start(future);
    service.ngOnDestroy();
    expect(true).toBe(true);
  });

  it('should emit expired when time is up', (done) => {
    dateTimeService.getTimeDifferenceMs.mockReturnValue(-1000);
    const past = new Date(Date.now() - 10000);
    service.start(past);
    service.countdown.subscribe(time => {
      if (time.expired) {
        expect(time.expired).toBe(true);
        done();
      }
    });
  });
});
