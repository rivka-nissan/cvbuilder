import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PersonalInfo } from '../cv.model';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-personal-form',
  imports: [FormsModule, NgIf],
  styles: [`
    form { display: flex; flex-direction: column; gap: 10px; }
    .error { color: red; font-size: 12px; }
  `],
  template: `
    <form #form="ngForm" (ngSubmit)="onSubmit(form.valid)">
      <h2>פרטים אישיים</h2>

      <label>שם מלא</label>
      <input name="fullName" [(ngModel)]="data.fullName" required #fullName="ngModel" (ngModelChange)="emit()" />
      <span class="error" *ngIf="fullName.invalid && fullName.touched">שדה חובה</span>

      <label>אימייל</label>
      <input name="email" type="email" [(ngModel)]="data.email" required email #email="ngModel" (ngModelChange)="emit()" />
      <span class="error" *ngIf="email.invalid && email.touched">אימייל לא תקין</span>

      <label>טלפון</label>
      <input name="phone" [(ngModel)]="data.phone" required pattern="^[0-9]+$" #phone="ngModel" (ngModelChange)="emit()" />
      <span class="error" *ngIf="phone.invalid && phone.touched">ספרות בלבד</span>

      <label>תיאור קצר</label>
      <textarea name="description" [(ngModel)]="data.description" required #desc="ngModel" (ngModelChange)="emit()"></textarea>
      <span class="error" *ngIf="desc.invalid && desc.touched">שדה חובה</span>

      <button type="submit">שמור פרטים אישיים</button>
    </form>
  `
})
export class PersonalFormComponent {
  personalChange = output<PersonalInfo>();

  data: PersonalInfo = { fullName: '', email: '', phone: '', description: '' };

  emit() {
    this.personalChange.emit({ ...this.data });
  }

  onSubmit(valid: boolean | null) {
    if (valid) this.emit();
  }
}
