import { Component, input } from '@angular/core';
import { FieldState } from '@angular/forms/signals';

@Component({
  selector: 'app-error-validation',
  imports: [],
  templateUrl: './error-validation.html',
  styleUrl: './error-validation.css',
})
export class ErrorValidation {
  err = input.required<FieldState<any, string>>();
}
