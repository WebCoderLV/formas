import { signal } from '@angular/core';
import { maxLength, minLength, pattern, required, SchemaPathTree } from '@angular/forms/signals';

export interface EmailModel {
  id?: number;
  sender: string;
  subject: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

export function createEmail() {
  return signal<EmailModel>({
    sender: '',
    subject: '',
    message: '',
    timestamp: new Date(),
    read: false,
  });
}

export function trimEmail(email: EmailModel): EmailModel {
  return {
    ...email,
    sender: email.sender.trim(),
    subject: email.subject.trim(),
    message: email.message.trim(),
  };
}

export function validateEmail(s: SchemaPathTree<EmailModel>) {
  pattern(s.sender, /^[a-zA-Z0-9._+-]+@([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/, {
    message: 'Invalid email format',
  });
  required(s.sender, { message: 'Sender is required' });
  required(s.subject, { message: 'Subject is required' });
  maxLength(s.subject, 100, { message: 'Subject cannot exceed 100 characters' });
  required(s.message, { message: 'Message is required' });
  minLength(s.message, 10, { message: 'Message must be at least 10 characters long' });
  maxLength(s.message, 500, { message: 'Message cannot exceed 500 characters' });
}
