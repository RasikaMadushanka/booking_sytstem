import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Booking {
  interviewSlotId: number;
  startTime: string;
  endTime: string;
  status: boolean;
  candidateName: string;
  candidateEmail: string;
  interviewerName: string;
  interviewerDepartment: string;
}

@Injectable({
  providedIn: 'root'
})
export class BookingServiceService {
  private apiUrl = 'http://localhost:8080/booking';

  constructor(private http: HttpClient) {}

  getAllBookings(): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.apiUrl}/all`);
  }
}