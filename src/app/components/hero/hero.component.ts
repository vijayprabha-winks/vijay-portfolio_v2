import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent {
  profileImagePath = 'assets/images/profile.jpeg';

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (img && img.src.indexOf('profile.jpg') === -1) {
      img.src = 'assets/images/profile.jpg';
    }
  }
}
