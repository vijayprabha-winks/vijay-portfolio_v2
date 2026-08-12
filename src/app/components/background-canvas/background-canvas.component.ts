import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy, inject, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../services/theme.service';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  baseAlpha: number;
}

@Component({
  selector: 'app-background-canvas',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="background-wrapper" [class.is-light]="!themeService.isDark()">
      <!-- Soft Aurora Blob Gradients -->
      <div class="aurora-blob blob-1"></div>
      <div class="aurora-blob blob-2"></div>
      <div class="aurora-blob blob-3"></div>
      
      <!-- Interactive Canvas Dot Field -->
      <canvas #canvasElement class="particle-canvas"></canvas>
      
      <!-- Subtle Noise Overlay for Luxury Print Texture -->
      <div class="noise-overlay"></div>
    </div>
  `,
  styleUrls: ['./background-canvas.component.scss']
})
export class BackgroundCanvasComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvasElement') canvasRef!: ElementRef<HTMLCanvasElement>;

  readonly themeService = inject(ThemeService);
  private readonly ngZone = inject(NgZone);

  private animationFrameId: number | null = null;
  private particles: Particle[] = [];
  private mouseX = 0;
  private mouseY = 0;
  private targetMouseX = 0;
  private targetMouseY = 0;
  private width = 0;
  private height = 0;
  private isReducedMotion = false;

  private mouseMoveListener?: (e: MouseEvent) => void;
  private resizeListener?: () => void;

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') return;

    this.checkReducedMotion();
    this.initCanvas();

    // Run animation loop outside Angular Zone for 60fps performance
    this.ngZone.runOutsideAngular(() => {
      this.setupListeners();
      this.createParticles();
      this.animate();
    });
  }

  ngOnDestroy(): void {
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
    }
    if (typeof window !== 'undefined') {
      if (this.mouseMoveListener) window.removeEventListener('mousemove', this.mouseMoveListener);
      if (this.resizeListener) window.removeEventListener('resize', this.resizeListener);
    }
  }

  private checkReducedMotion(): void {
    if (typeof window !== 'undefined' && window.matchMedia) {
      this.isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
  }

  private initCanvas(): void {
    const canvas = this.canvasRef.nativeElement;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    canvas.width = this.width;
    canvas.height = this.height;
  }

  private setupListeners(): void {
    this.mouseMoveListener = (e: MouseEvent) => {
      this.targetMouseX = (e.clientX - this.width / 2) * 0.05;
      this.targetMouseY = (e.clientY - this.height / 2) * 0.05;
    };

    this.resizeListener = () => {
      this.initCanvas();
      this.createParticles();
    };

    window.addEventListener('mousemove', this.mouseMoveListener, { passive: true });
    window.addEventListener('resize', this.resizeListener, { passive: true });
  }

  private createParticles(): void {
    this.particles = [];
    const count = Math.floor((this.width * this.height) / 14000);
    const particleCount = this.isReducedMotion ? Math.min(count, 20) : Math.min(count, 70);

    for (let i = 0; i < particleCount; i++) {
      const radius = Math.random() * 1.5 + 0.8;
      const baseAlpha = Math.random() * 0.4 + 0.15;
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * (this.isReducedMotion ? 0.1 : 0.4),
        vy: (Math.random() - 0.5) * (this.isReducedMotion ? 0.1 : 0.4),
        radius,
        alpha: baseAlpha,
        baseAlpha
      });
    }
  }

  private animate = (): void => {
    const canvas = this.canvasRef.nativeElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Smooth mouse parallax movement
    this.mouseX += (this.targetMouseX - this.mouseX) * 0.05;
    this.mouseY += (this.targetMouseY - this.mouseY) * 0.05;

    ctx.clearRect(0, 0, this.width, this.height);

    const isDark = this.themeService.isDark();
    const particleColor = isDark ? '16, 185, 129' : '5, 150, 105'; // Emerald green rgb
    const lineDistance = 140;

    // Draw connecting lines between close particles
    for (let i = 0; i < this.particles.length; i++) {
      const p1 = this.particles[i];

      // Update position
      p1.x += p1.vx;
      p1.y += p1.vy;

      // Wrap edges
      if (p1.x < 0) p1.x = this.width;
      if (p1.x > this.width) p1.x = 0;
      if (p1.y < 0) p1.y = this.height;
      if (p1.y > this.height) p1.y = 0;

      // Apply mouse parallax to particle positions during draw
      const renderX = p1.x + this.mouseX;
      const renderY = p1.y + this.mouseY;

      // Draw particle
      ctx.beginPath();
      ctx.arc(renderX, renderY, p1.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${particleColor}, ${p1.alpha})`;
      ctx.fill();

      // Connect lines
      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const rX2 = p2.x + this.mouseX;
        const rY2 = p2.y + this.mouseY;

        const dx = renderX - rX2;
        const dy = renderY - rY2;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < lineDistance) {
          const lineAlpha = (1 - dist / lineDistance) * 0.15;
          ctx.beginPath();
          ctx.moveTo(renderX, renderY);
          ctx.lineTo(rX2, rY2);
          ctx.strokeStyle = `rgba(${particleColor}, ${lineAlpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    if (!this.isReducedMotion) {
      this.animationFrameId = requestAnimationFrame(this.animate);
    }
  };
}
