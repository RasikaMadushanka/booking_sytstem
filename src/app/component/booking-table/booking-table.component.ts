import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingServiceService, Booking } from '../../service/booking-service.service';

@Component({
  selector: 'app-booking-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './booking-table.component.html',
  styleUrls: ['./booking-table.component.css']
})
export class BookingTableComponent implements OnInit {

  bookings: Booking[] = [];

  constructor(private bookingService: BookingServiceService) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    this.bookingService.getAllBookings().subscribe({
      next: data => this.bookings = data,
      error: err => console.error('Failed to load bookings', err)
    });
  }
}