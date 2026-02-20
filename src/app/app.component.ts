import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TimeSlotComponent } from "./component/time-slot/time-slot.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'booking';
}
