import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  project: string;
  client: string;
  bullets: string[];
  tags: string[];
  expanded?: boolean;
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss']
})
export class ExperienceComponent {
  experiences = signal<ExperienceItem[]>([
    {
      id: 'tdit',
      role: 'Angular Developer',
      company: 'TDIT Solutions Private Limited',
      period: 'Oct 2024 – Present',
      location: 'Ambattur, Chennai',
      project: 'Smart Sort — Recycling Materials Management Platform',
      client: 'Saudi Arabia',
      expanded: true,
      bullets: [
        'Designed and implemented a high-performance backoffice web dashboard in Angular for real-time monitoring of recycling operations, collection pickups, collector performance, and center metrics.',
        'Integrated interactive data visualization (charts, graphs, metrics tables) to analyze recycling volumes, pickup efficiency rates, and municipal participation metrics.',
        'Implemented Google Maps API for real-time order tracking, route visualization, and geo-tracking collector vehicles.',
        'Seamlessly integrated RESTful APIs with backend microservices for live status telemetry and instant operational alerts.'
      ],
      tags: ['Angular 18', 'TypeScript', 'Google Maps API', 'Data Visualization', 'REST APIs', 'SCSS', 'Agile']
    },
    {
      id: 'vidhvathamah',
      role: 'Angular Developer',
      company: 'Vidhvathamah Technologies Private Limited',
      period: 'Jan 2024 – Oct 2024',
      location: 'Chennai, India',
      project: 'IDAN Health — Digital Health Platform',
      client: 'Healthcare Sector',
      expanded: true,
      bullets: [
        'Engineered secure doctor and patient portals for registration, role-based authentication, and encrypted communication workflows.',
        'Managed and supported day-to-day platform operations, resolving critical production issues and enhancing platform uptime.',
        'Optimized frontend render performance, state management, and lazy loading to maximize application scalability and user retention.',
        'Collaborated with backend engineers to integrate complex health data payloads, patient records, and authentication tokens.'
      ],
      tags: ['Angular', 'TypeScript', 'Digital Health', 'Role Authentication', 'REST APIs', 'Performance Tuning']
    },
    {
      id: 'sathi',
      role: 'React Developer',
      company: 'Sathi Systems Private Limited',
      period: 'Sep 2022 – Apr 2023',
      location: 'Chennai, India',
      project: 'Waterlinks — Utility Billing Platform',
      client: 'Japan Municipalities',
      expanded: false,
      bullets: [
        'Managed a digital water-usage and automated billing system deployed for Japanese municipal utility boards.',
        'Collected, cleaned, and validated large-scale water consumption datasets, ensuring high-accuracy billing calculation.',
        'Engineered meter-reading input interfaces and automated calculation logic for seasonal tariffs and consumption tiers.',
        'Integrated REST APIs for real-time data exchange between field meter readers and core municipal databases.'
      ],
      tags: ['React.js', 'JavaScript (ES6+)', 'Automated Billing', 'Data Validation', 'REST APIs', 'Japanese Client']
    }
  ]);

  toggleExpand(index: number): void {
    this.experiences.update(items => {
      const updated = [...items];
      updated[index] = { ...updated[index], expanded: !updated[index].expanded };
      return updated;
    });
  }
}
