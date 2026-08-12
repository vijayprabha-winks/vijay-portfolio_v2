import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, ScrollRevealDirective],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  isSubmitting = signal(false);
  submitSuccess = signal(false);
  submitError = signal('');

  onSubmit(form: NgForm): void {
    if (form.invalid) return;

    this.isSubmitting.set(true);
    this.submitError.set('');

    // Simulate interactive transmission feedback
    setTimeout(() => {
      this.isSubmitting.set(false);
      this.submitSuccess.set(true);

      // Open native mailto draft as fallback
      const mailtoUrl = `mailto:vijayprabha.dev@gmail.com?subject=${encodeURIComponent(this.formData.subject || 'Portfolio Contact from ' + this.formData.name)}&body=${encodeURIComponent('From: ' + this.formData.name + ' (' + this.formData.email + ')\n\n' + this.formData.message)}`;
      
      window.location.href = mailtoUrl;

      // Reset form after delay
      setTimeout(() => {
        form.resetForm();
        this.submitSuccess.set(false);
      }, 5000);
    }, 1000);
  }
}
