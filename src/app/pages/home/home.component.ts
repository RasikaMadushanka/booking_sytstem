import { Component } from '@angular/core';
import { TimeSlotComponent } from "../../component/time-slot/time-slot.component";

@Component({
  selector: 'app-home',
  imports: [TimeSlotComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
