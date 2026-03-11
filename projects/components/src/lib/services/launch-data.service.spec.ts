import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { LaunchDataService } from './launch-data.service';

describe('LaunchDataService', () => {
  let service: LaunchDataService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [LaunchDataService],
    });
    service = TestBed.inject(LaunchDataService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch all launches', () => {
    const mockLaunches = [{ id: '1', name: 'Test Launch' }];
    service.getLaunches().subscribe(launches => {
      expect(launches).toEqual(mockLaunches);
    });
    const req = httpMock.expectOne('https://api.spacexdata.com/v5/launches');
    expect(req.request.method).toBe('GET');
    req.flush(mockLaunches);
  });

  it('should return empty array on error', () => {
    service.getLaunches().subscribe(launches => {
      expect(launches).toEqual([]);
    });
    const req = httpMock.expectOne('https://api.spacexdata.com/v5/launches');
    req.error(new ProgressEvent('error'));
  });

  it('should fetch upcoming launches', () => {
    service.getUpcomingLaunches().subscribe();
    const req = httpMock.expectOne('https://api.spacexdata.com/v5/launches/upcoming');
    expect(req.request.method).toBe('GET');
    req.flush([]);
  });

  it('should fetch past launches', () => {
    service.getPastLaunches().subscribe();
    const req = httpMock.expectOne('https://api.spacexdata.com/v5/launches/past');
    expect(req.request.method).toBe('GET');
    req.flush([]);
  });
});
