import { Component, inject } from '@angular/core';
import { form, FormField, submit } from '@angular/forms/signals';
import { createEmail, validateEmail } from './email_model';
import { ErrorValidation } from '../error-validation/error-validation';
import { Mail } from '../services/mail';
import { Clock } from '../clock/clock';

@Component({
  selector: 'app-email',
  imports: [FormField, ErrorValidation, Clock],
  templateUrl: './email.html',
  styleUrl: './email.css',
})
export class Email {
  emailService = inject(Mail);

  emailForm = form(createEmail(), (p) => validateEmail(p));

  trimSender() {
    this.emailForm.sender().value.set(this.emailForm.sender().value().trim());
  }

  trimSubject() {
    this.emailForm.subject().value.set(this.emailForm.subject().value().trim());
  }

  trimMessage() {
    this.emailForm.message().value.set(this.emailForm.message().value().trim());
  }

  submitMessige() {
    submit(this.emailForm, async (f) => {
      const success = await this.emailService.sendEmail(f);
      if (success) {
        console.log('Email sent successfully');
        this.emailForm().reset();
      } else {
        console.log('Failed to send email');
      }
    });
  }
}
