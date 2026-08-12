import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

interface SkillCategory {
  title: string;
  subtitle: string;
  icon: string;
  skills: Array<{ name: string; level: string; iconSymbol?: string }>;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent {
  categories: SkillCategory[] = [
    {
      title: 'Languages & Frameworks',
      subtitle: 'Core frontend engine & application frameworks',
      icon: '⚡',
      skills: [
        { name: 'Angular (18+)', level: 'Expert', iconSymbol: '🅰️' },
        { name: 'TypeScript', level: 'Advanced', iconSymbol: 'TS' },
        { name: 'JavaScript (ES6+)', level: 'Advanced', iconSymbol: 'JS' },
        { name: 'React.js', level: 'Proficient', iconSymbol: '⚛️' },
        { name: 'HTML5', level: 'Expert', iconSymbol: '🌐' },
        { name: 'CSS3 / SCSS', level: 'Expert', iconSymbol: '🎨' },
        { name: 'Bootstrap', level: 'Proficient', iconSymbol: '🅱️' }
      ]
    },
    {
      title: 'Tools & Practices',
      subtitle: 'APIs, architecture, maps & agile delivery',
      icon: '🛠️',
      skills: [
        { name: 'REST API Integration', level: 'Expert', iconSymbol: '🔌' },
        { name: 'Google Maps API / GIS', level: 'Advanced', iconSymbol: '📍' },
        { name: 'Git & GitHub', level: 'Advanced', iconSymbol: '🐙' },
        { name: 'Agile / Scrum', level: 'Proficient', iconSymbol: '🔄' },
        { name: 'Responsive Web Design', level: 'Expert', iconSymbol: '📱' },
        { name: 'Real-time Telemetry', level: 'Advanced', iconSymbol: '📈' }
      ]
    },
    {
      title: 'Languages Spoken',
      subtitle: 'Global communication & linguistic certifications',
      icon: '🗣️',
      skills: [
        { name: 'English', level: 'Professional', iconSymbol: '🇬🇧' },
        { name: 'Tamil', level: 'Native', iconSymbol: '🇮🇳' },
        { name: 'Japanese (JLPT N5)', level: 'Certified', iconSymbol: '🇯🇵' }
      ]
    }
  ];
}
