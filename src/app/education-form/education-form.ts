import { Component, output } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormArray, Validators, FormGroup } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { Education } from '../cv.model';

@Component({
  selector: 'app-education-form',
  imports: [ReactiveFormsModule, NgFor, NgIf],
  styles: [`
    .edu-item { border: 1px solid #ccc; padding: 12px; margin-bottom: 12px; border-radius: 6px; }
    .error { color: red; font-size: 12px; }
    .courses { display: flex; flex-direction: column; gap: 6px; margin-top: 6px; }
    .course-row { display: flex; gap: 6px; }
    button { margin-top: 6px; }
  `],
  template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <h2>השכלה</h2>

      <div formArrayName="educations">
        <div *ngFor="let edu of educations.controls; let i = index" [formGroupName]="i" class="edu-item">
          <h3>פריט השכלה {{ i + 1 }}
            <button type="button" (click)="removeEducation(i)" [disabled]="educations.length === 1">הסר</button>
          </h3>

          <label>מוסד לימודים</label>
          <input formControlName="institution" />
          <span class="error" *ngIf="getCtrl(i,'institution').invalid && getCtrl(i,'institution').touched">שדה חובה</span>

          <label>סוג תואר</label>
          <select formControlName="degreeType">
            <option value="">בחר...</option>
            <option value="certificate">תעודה</option>
            <option value="bachelor">תואר ראשון</option>
            <option value="master">תואר שני</option>
            <option value="phd">דוקטורט</option>
          </select>
          <span class="error" *ngIf="getCtrl(i,'degreeType').invalid && getCtrl(i,'degreeType').touched">שדה חובה</span>

          <label>תחום לימודים</label>
          <input formControlName="field" />
          <span class="error" *ngIf="getCtrl(i,'field').invalid && getCtrl(i,'field').touched">שדה חובה</span>

          <label>תאריך התחלה</label>
          <input type="date" formControlName="startDate" />

          <label>תאריך סיום</label>
          <input type="date" formControlName="endDate" />

          <label>סטטוס</label>
          <select formControlName="status">
            <option value="completed">סיימתי</option>
            <option value="ongoing">לומדת כרגע</option>
          </select>

          <label>ממוצע ציונים (0–100)</label>
          <input type="number" formControlName="average" min="0" max="100" />
          <span class="error" *ngIf="getCtrl(i,'average').invalid && getCtrl(i,'average').touched">0–100 בלבד</span>

          <label>הצטיינות</label>
          <input type="checkbox" formControlName="distinction" />

          <label>תיאור קצר</label>
          <textarea formControlName="description"></textarea>

          <label>קורסים מרכזיים</label>
          <div formArrayName="courses" class="courses">
            <div *ngFor="let course of getCourses(i).controls; let j = index" class="course-row">
              <input [formControlName]="j" placeholder="שם קורס" />
              <button type="button" (click)="removeCourse(i, j)" [disabled]="getCourses(i).length === 1">הסר</button>
            </div>
            <span class="error" *ngIf="getCourses(i).invalid && getCourses(i).touched">לפחות קורס אחד</span>
          </div>
          <button type="button" (click)="addCourse(i)">+ הוסף קורס</button>
        </div>
      </div>

      <button type="button" (click)="addEducation()">+ הוסף השכלה</button>
      <button type="submit">שמור השכלה</button>
    </form>
  `
})
export class EducationFormComponent {
  educationChange = output<Education[]>();

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      educations: this.fb.array([this.createEdu()])
    });

    this.form.valueChanges.subscribe(() => {
      if (this.form.valid) this.emitValue();
    });
  }

  get educations(): FormArray {
    return this.form.get('educations') as FormArray;
  }

  getCourses(i: number): FormArray {
    return this.educations.at(i).get('courses') as FormArray;
  }

  getCtrl(i: number, name: string) {
    return this.educations.at(i).get(name)!;
  }

  createEdu(): FormGroup {
    return this.fb.group({
      institution: ['', Validators.required],
      degreeType: ['', Validators.required],
      field: ['', Validators.required],
      startDate: [''],
      endDate: [''],
      status: ['completed'],
      average: [null, [Validators.min(0), Validators.max(100)]],
      distinction: [false],
      description: [''],
      courses: this.fb.array([this.fb.control('', Validators.required)])
    });
  }

  addEducation() {
    this.educations.push(this.createEdu());
  }

  removeEducation(i: number) {
    if (this.educations.length > 1) this.educations.removeAt(i);
  }

  addCourse(i: number) {
    this.getCourses(i).push(this.fb.control('', Validators.required));
  }

  removeCourse(i: number, j: number) {
    if (this.getCourses(i).length > 1) this.getCourses(i).removeAt(j);
  }

  emitValue() {
    this.educationChange.emit(this.form.value.educations as Education[]);
  }

  onSubmit() {
    this.form.markAllAsTouched();
    if (this.form.valid) this.emitValue();
  }
}
