import { Component } from '@angular/core';
import { BookingTableComponent } from "../../component/booking-table/booking-table.component";

@Component({
  selector: 'app-admin',
  imports: [BookingTableComponent],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent {

}
