import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderDashboard } from './header-dashboard/header-dashboard';

@Component({
  selector: 'app-admin',
  imports: [RouterOutlet,HeaderDashboard],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin {

}
