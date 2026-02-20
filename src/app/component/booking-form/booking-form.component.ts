import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TimeServiceService, SlotDto, BookingDto } from '../../service/time-service.service';
import { Candidate, CandidateService } from '../../service/canidate-service.service';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking-form.component.html',
  styleUrls: ['./booking-form.component.css']
})
export class BookingFormComponent implements OnInit {

  slotId?: number;
  slot?: SlotDto;

  firstname = '';
  lastname = '';
  email = '';
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private timeService: TimeServiceService,
    private candidateService: CandidateService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.slotId = +params['slotId'];
      if (this.slotId) this.loadSlot(this.slotId);
    });
  }

  loadSlot(id: number): void {
    this.timeService.getAllSlots().subscribe(slots => {
      this.slot = slots.find(s => s.id === id);
    });
  }

  submitBooking(): void {
    if (!this.slotId) return;
    this.loading = true;

    // STEP 1: Add candidate
    const candidate: Candidate = {
      firstname: this.firstname,
      lastname: this.lastname,
      email: this.email
    };

    this.candidateService.addCandidate(candidate).subscribe({
      next: () => {
        // STEP 2: Book the slot
        const booking: BookingDto = {
          firstname: this.firstname,
          lastname: this.lastname,
          candidateEmail: this.email // Must match backend
        };

        this.timeService.bookSlot(this.slotId!, booking).subscribe({
          next: () => {
            alert('Booking successful!');
            this.router.navigate(['/time-slots']);
          },
          error: err => {
            this.loading = false;
            alert(err.error?.message || 'Failed to book slot');
          }
        });
      },
      error: err => {
        this.loading = false;
        alert(err.error?.message || 'Failed to add candidate');
      }
    });
  }
}