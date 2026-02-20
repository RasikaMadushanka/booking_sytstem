import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimeServiceService, SlotDto } from '../../service/time-service.service';
import { Router } from '@angular/router';
import { Subscription, interval } from 'rxjs';

@Component({
  selector: 'app-time-slot',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './time-slot.component.html',
  styleUrls: ['./time-slot.component.css']
})
export class TimeSlotComponent implements OnInit, OnDestroy {

  slots: SlotDto[] = [];
  loading = false;
  private timerSub?: Subscription;

  constructor(private timeService: TimeServiceService, private router: Router) {}

  ngOnInit(): void {
    this.loadSlots();

    // Refresh every 10 seconds
    this.timerSub = interval(10000).subscribe(() => this.refreshSlotStatus());
  }

  ngOnDestroy(): void {
    this.timerSub?.unsubscribe();
  }

  loadSlots(): void {
    this.loading = true;

    this.timeService.getAllSlots().subscribe({
      next: slots => {
        this.slots = slots;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        alert('Failed to load slots');
      }
    });
  }

  refreshSlotStatus(): void {
    this.loadSlots();   // ✅ FIXED
  }

  bookSlot(slot: SlotDto): void {
    if (!slot.id || slot.action !== 'Available') return;

    this.router.navigate(['/booking-form'], {
      queryParams: { slotId: slot.id }
    });
  }

  getStatus(slot: SlotDto): string {
    return slot.action ?? 'Unknown';
  }

  getRowClass(slot: SlotDto): string {
    switch (this.getStatus(slot)) {
      case 'Expired': return 'bg-gray-200 text-gray-500';
      case 'Available': return 'bg-green-50';
      case 'Booked': return 'bg-blue-50';
      default: return '';
    }
  }

  getBadgeClass(slot: SlotDto): string {
    switch (this.getStatus(slot)) {
      case 'Available':
        return 'bg-green-200 text-green-800 px-2 py-1 rounded-full text-sm font-semibold';
      case 'Booked':
        return 'bg-blue-200 text-blue-800 px-2 py-1 rounded-full text-sm font-semibold';
      case 'Expired':
        return 'bg-gray-300 text-gray-700 px-2 py-1 rounded-full text-sm font-semibold';
      default:
        return '';
    }
  }

  isBookDisabled(slot: SlotDto): boolean {
    return this.loading || slot.action !== 'Available';
  }
}