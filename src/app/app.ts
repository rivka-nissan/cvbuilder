import { Component, signal } from '@angular/core';
import { PersonalFormComponent } from './personal-form/personal-form';
import { EducationFormComponent } from './education-form/education-form';
import { CvPreviewComponent } from './cv-preview/cv-preview';
import { PersonalInfo, Education } from './cv.model';

@Component({
  selector: 'app-root',
  imports: [PersonalFormComponent, EducationFormComponent, CvPreviewComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  personal = signal<PersonalInfo>({ fullName: '', email: '', phone: '', description: '' });
  educations = signal<Education[]>([]);

  onPersonalChange(data: PersonalInfo) {
    this.personal.set(data);
  }

  onEducationChange(data: Education[]) {
    this.educations.set(data);
  }
}
