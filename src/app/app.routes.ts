import { Routes } from '@angular/router';
import { BookingFormComponent } from './component/booking-form/booking-form.component';
import { HomeComponent } from './pages/home/home.component';
import { BookingTableComponent } from './component/booking-table/booking-table.component';

export const routes: Routes = [
    {
        path:'home',
        component:HomeComponent
    },
  {
    path: 'booking-form',
    component: BookingFormComponent
  }
  ,
  {
    path:'admin',
    component:BookingTableComponent
  }
];