import { inject, Injectable } from '@angular/core';
import { FieldTree } from '@angular/forms/signals';
import { EmailModel } from '../email/email_model';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Mail {
  http = inject(HttpClient);

  path: string = 'http://localhost:8080';

  async sendEmail(emailForm: FieldTree<EmailModel>): Promise<boolean> {
    try {
      const result = await firstValueFrom(
        this.http.post(this.path + '/api/1v/email', emailForm().value(), { observe: 'response' }),
      );
      return result.status === 200;
    } catch (error) {
      return false;
    }
  }
}
