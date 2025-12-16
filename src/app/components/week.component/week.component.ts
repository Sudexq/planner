import { Component } from '@angular/core';
import { DayInterface } from '../../model/day.model';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { AddModal } from '../add-modal.component/add-modal.component';

@Component({
  selector: 'app-week',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './week.component.html',
  styleUrl: './week.component.css',
})
export class WeekComponent {
  constructor(private dialog: MatDialog) {}

  days: DayInterface[] = [
    { id: 0, name: 'monday', active: true },
    { id: 1, name: 'tuesday', active: false },
    { id: 2, name: 'wednesday', active: false },
    { id: 3, name: 'thursday', active: true },
    { id: 4, name: 'friday', active: true },
    { id: 5, name: 'saturday', active: false },
    { id: 6, name: 'sunday', active: false },
  ];

  getSegment(day: DayInterface): string {
    return day.id < 5 ? 'Workday' : 'Weekend';
  }
  openModal() {
    this.dialog.open(AddModal, {
      width: '600px',
      height: 'auto',
    });
  }
}
