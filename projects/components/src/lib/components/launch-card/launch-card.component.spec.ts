import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LaunchCardComponent } from './launch-card.component';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { Launch } from '../../services/launch-data.service';

describe('LaunchCardComponent', () => {
  let component: LaunchCardComponent;
  let fixture: ComponentFixture<LaunchCardComponent>;

  const mockLaunch: Launch = {
    id: '1',
    name: 'Falcon 9',
    date_utc: '2023-01-01T00:00:00.000Z',
    success: true,
    upcoming: false,
    details: 'Test launch details',
    links: { patch: { small: null, large: null }, webcast: null },
    rocket: 'rocket-1',
    launchpad: 'launchpad-1',
    flight_number: 1,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LaunchCardComponent, NoopAnimationsModule],
    }).compileComponents();
    fixture = TestBed.createComponent(LaunchCardComponent);
    component = fixture.componentInstance;
    component.launch = mockLaunch;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show success status for successful launch', () => {
    expect(component.missionStatus).toBe('success');
  });

  it('should show upcoming status for upcoming launch', () => {
    component.launch = { ...mockLaunch, upcoming: true };
    expect(component.missionStatus).toBe('upcoming');
  });

  it('should show failure status for failed launch', () => {
    component.launch = { ...mockLaunch, success: false, upcoming: false };
    expect(component.missionStatus).toBe('failure');
  });
});
