import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatTimepickerModule } from '@angular/material/timepicker';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { provideNativeDateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-add-modal',
  providers: [provideNativeDateAdapter()],
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, MatTimepickerModule],
  templateUrl: './add-modal.component.html',
  styleUrl: './add-modal.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddModal {}
