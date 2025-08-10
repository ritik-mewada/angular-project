import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrls: ['./form.scss'],
})
export class Form implements OnInit {
  contactForm!: FormGroup;
  submitted = false;
  showSuccessMessage = false;

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.createForm();
  }

  createForm(): void {
    this.contactForm = this.formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [
        '',
        [Validators.required, Validators.pattern(/^\+?[\d\s\-\(\)]{10,}$/)],
      ],
      subject: ['', [Validators.required, Validators.minLength(5)]],
      message: [
        '',
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(500),
        ],
      ],
      newsletter: [false],
      priority: ['medium', Validators.required],
    });
  }

  get f() {
    return this.contactForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.contactForm.invalid) {
      return;
    }

    // Simulate form submission
    console.log('Form Submitted:', this.contactForm.value);

    // Show success message
    this.showSuccessMessage = true;

    // Reset form after 3 seconds
    setTimeout(() => {
      this.resetForm();
    }, 3000);
  }

  resetForm(): void {
    this.submitted = false;
    this.showSuccessMessage = false;
    this.contactForm.reset();
    this.contactForm.patchValue({
      priority: 'medium',
      newsletter: false,
    });
  }

  hasError(field: string, errorType?: string): boolean {
    const control = this.contactForm.get(field);
    if (!control) return false;

    if (errorType) {
      return (
        control.hasError(errorType) &&
        (control.dirty || control.touched || this.submitted)
      );
    }

    return (
      control.invalid && (control.dirty || control.touched || this.submitted)
    );
  }

  getErrorMessage(field: string): string {
    const control = this.contactForm.get(field);
    if (!control || !control.errors) return '';

    const errors = control.errors;

    if (errors['required'])
      return `${this.getFieldDisplayName(field)} is required`;
    if (errors['email']) return 'Please enter a valid email address';
    if (errors['minlength'])
      return `${this.getFieldDisplayName(field)} must be at least ${
        errors['minlength'].requiredLength
      } characters`;
    if (errors['maxlength'])
      return `${this.getFieldDisplayName(field)} cannot exceed ${
        errors['maxlength'].requiredLength
      } characters`;
    if (errors['pattern']) return 'Please enter a valid phone number';

    return 'Invalid input';
  }

  private getFieldDisplayName(field: string): string {
    const displayNames: { [key: string]: string } = {
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      subject: 'Subject',
      message: 'Message',
    };
    return displayNames[field] || field;
  }
}
