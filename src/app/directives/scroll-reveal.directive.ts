import { Directive, ElementRef, AfterViewInit, OnDestroy, Input } from '@angular/core';

@Directive({
  selector: '[appScrollReveal]',
  standalone: true
})
export class ScrollRevealDirective implements AfterViewInit, OnDestroy {
  @Input() revealDelay: string = '0s';

  private observer?: IntersectionObserver;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    const nativeEl = this.el.nativeElement;
    nativeEl.classList.add('reveal-element');

    if (this.revealDelay !== '0s') {
      nativeEl.style.transitionDelay = this.revealDelay;
    }

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      nativeEl.classList.add('reveal-visible');
      return;
    }

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          nativeEl.classList.add('reveal-visible');
          if (this.observer) {
            this.observer.unobserve(nativeEl);
          }
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    this.observer.observe(nativeEl);
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}
