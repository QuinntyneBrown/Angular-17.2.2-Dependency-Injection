import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let service: ThemeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ThemeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize with dark mode', (done) => {
    service.isDarkMode$.subscribe(isDark => {
      expect(isDark).toBe(true);
      done();
    });
  });

  it('should toggle theme', (done) => {
    service.toggleTheme();
    service.isDarkMode$.subscribe(isDark => {
      expect(isDark).toBe(false);
      done();
    });
  });

  it('should toggle back to dark', (done) => {
    service.toggleTheme(); // to light
    service.toggleTheme(); // back to dark
    service.isDarkMode$.subscribe(isDark => {
      expect(isDark).toBe(true);
      done();
    });
  });
});
