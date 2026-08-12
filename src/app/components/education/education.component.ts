import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.scss']
})
export class EducationComponent {
  educationList = [
    {
      title: 'Bachelor of Civil Engineering',
      institution: 'Sardar Raja College of Engineering',
      period: '2016 – 2020',
      type: 'Degree',
      badge: 'B.E.',
      description: 'Strong foundation in analytical problem solving, structural logic, mathematical modeling, and project management fundamentals.',
      icon: '🎓'
    },
    {
      title: 'Japanese Language Proficiency Test',
      institution: 'Japan Foundation / JEES',
      period: 'Certified',
      type: 'Certification',
      badge: 'JLPT N5',
      description: 'Official N5 level certification demonstrating capability in reading, writing, and practical Japanese communication in international technical teams.',
      icon: '🇯🇵'
    }
  ];
}
