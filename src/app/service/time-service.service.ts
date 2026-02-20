import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SlotDto {
  id?: number;
  startTime: string;
  endTime: string;
  status: boolean;
  action?: string;
  description?: string;
  interviewerName?: string;
  interviewerDepartment?: string;
  candidateName?: string;
  candidateEmail?: string;
  bookedBy?: string;
}

export interface BookingDto {
  firstname: string;
  lastname: string;
   candidateEmail: string;
}

@Injectable({
  providedIn: 'root'
})
export class TimeServiceService {
  private slotUrl = 'http://localhost:8080/slot';
  private bookingUrl = 'http://localhost:8080/booking';

  constructor(private http: HttpClient) {}

  getAllSlots(): Observable<SlotDto[]> {
    return this.http.get<SlotDto[]>(`${this.slotUrl}/all`);
  }

  addSlot(interviewerId: number, slot: SlotDto): Observable<void> {
    return this.http.post<void>(`${this.slotUrl}/add/${interviewerId}`, slot);
  }

  bookSlot(slotId: number, booking: BookingDto): Observable<SlotDto> {
    return this.http.post<SlotDto>(`${this.bookingUrl}/add/${slotId}`, booking);
  }

  enrichSlot(slot: SlotDto): SlotDto {
    const now = new Date();
    const end = new Date(slot.endTime);

    if (slot.status) {
      slot.action = 'Booked';
    } else if (now > end) {
      slot.action = 'Expired';
      slot.status = false;
    } else {
      slot.action = 'Available';
    }

    if (slot.action === 'Booked') {
      slot.bookedBy = slot.candidateName;
    }

    return slot;
  }
}