import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface Launch {
  id: string;
  name: string;
  date_utc: string;
  success: boolean | null;
  upcoming: boolean;
  details: string | null;
  links: {
    patch: { small: string | null; large: string | null };
    webcast: string | null;
  };
  rocket: string;
  launchpad: string;
  flight_number: number;
}

@Injectable()
export class LaunchDataService {
  private readonly apiUrl = 'https://api.spacexdata.com/v5/launches';

  constructor(private http: HttpClient) {}

  getLaunches(): Observable<Launch[]> {
    return this.http.get<Launch[]>(this.apiUrl).pipe(
      catchError(() => of([]))
    );
  }

  getUpcomingLaunches(): Observable<Launch[]> {
    return this.http.get<Launch[]>(`${this.apiUrl}/upcoming`).pipe(
      catchError(() => of([]))
    );
  }

  getPastLaunches(): Observable<Launch[]> {
    return this.http.get<Launch[]>(`${this.apiUrl}/past`).pipe(
      catchError(() => of([]))
    );
  }
}
