import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  stats = [
    { label: 'Years Experience', value: '3+', suffix: 'Yrs', desc: 'Enterprise Angular & React Web Dev' },
    { label: 'Client Projects', value: '3', suffix: 'Major', desc: 'Smart Sort, IDAN Health, Waterlinks' },
    { label: 'Languages Spoken', value: '3', suffix: 'Fluent', desc: 'English, Tamil, Japanese (JLPT N5)' }
  ];

  highlights = [
    {
      title: 'Real-Time Data Visualization',
      description: 'Building interactive charts, collection counters, and dynamic metrics tables for complex operational dashboards.',
      icon: '📊'
    },
    {
      title: 'GIS & Google Maps Integration',
      description: 'Architecting live collector route tracking, pickup location geo-fencing, and spatial operational monitoring.',
      icon: '🗺️'
    },
    {
      title: 'Performance & Scalability',
      description: 'Optimizing frontend state, lazy-loading modules, and refining REST API integrations for lightning-fast responsiveness.',
      icon: '⚡'
    }
  ];
}
