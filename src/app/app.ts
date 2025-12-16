import { Component, signal } from '@angular/core';
//import { RouterOutlet } from '@angular/router';
import { WeekComponent } from "./components/week.component/week.component";

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [WeekComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('planner-app');
}
