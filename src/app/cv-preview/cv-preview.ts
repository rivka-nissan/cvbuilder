import { Component, input } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { PersonalInfo, Education } from '../cv.model';

@Component({
  selector: 'app-cv-preview',
  imports: [NgFor, NgIf],
  styles: [`
    .cv { border: 2px solid #333; padding: 20px; border-radius: 8px; background: #fafafa; }
    h2 { border-bottom: 1px solid #ccc; padding-bottom: 6px; }
    .edu-item { margin-bottom: 12px; padding: 8px; background: #f0f0f0; border-radius: 4px; }
    .badge { background: gold; padding: 2px 6px; border-radius: 4px; font-size: 12px; }
  `],
  template: `
    <div class="cv">
      <h2>תצוגת קורות חיים</h2>

      <ng-container *ngIf="personal() as p">
        <h3>{{ p.fullName }}</h3>
        <p>📧 {{ p.email }} | 📞 {{ p.phone }}</p>
        <p>{{ p.description }}</p>
      </ng-container>

      <h3 *ngIf="educations().length">השכלה</h3>
      <div *ngFor="let edu of educations()" class="edu-item">
        <strong>{{ edu.institution }}</strong> – {{ edu.degreeType }} ב{{ edu.field }}
        <span class="badge" *ngIf="edu.distinction">הצטיינות</span>
        <p>{{ edu.startDate }} – {{ edu.status === 'ongoing' ? 'כרגע' : edu.endDate }}</p>
        <p *ngIf="edu.average != null">ממוצע: {{ edu.average }}</p>
        <p *ngIf="edu.description">{{ edu.description }}</p>
        <p *ngIf="edu.courses.length">קורסים: {{ edu.courses.join(', ') }}</p>
      </div>
    </div>
  `
})
export class CvPreviewComponent {
  personal = input<PersonalInfo>({ fullName: '', email: '', phone: '', description: '' });
  educations = input<Education[]>([]);
}
