import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SITE } from '../../data/site.config';
import { ContactService } from '../../services/contact.service';

type Status = 'idle' | 'sending' | 'sent' | 'mail-app' | 'error';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  private readonly contact = inject(ContactService);

  protected readonly site = SITE;
  protected readonly status = signal<Status>('idle');
  /** Errors show only after the first attempt to send. */
  protected readonly tried = signal(false);

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)]],
    message: ['', [Validators.required, Validators.pattern(/\S/)]],
  });

  /** The little bar chart along the foot of the page. */
  protected readonly bars = Array.from({ length: 36 }, (_, i) => ({
    height: Math.round(34 + 58 * Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.37 + 0.6))),
    colour: ['#bfe5cf', '#ffd0b5', '#c6dbf9', '#f5b9cd', '#d8cdf6', '#fbe6ae'][i % 6],
    seconds: 3 + (i % 5) * 0.5,
    delay: -i * 0.35,
  }));

  protected invalid(field: 'name' | 'email' | 'message'): boolean {
    return this.tried() && this.form.controls[field].invalid;
  }

  protected async submit(): Promise<void> {
    if (this.status() === 'sending') return;
    this.tried.set(true);
    if (this.form.invalid) {
      const first = (['name', 'email', 'message'] as const).find(
        (f) => this.form.controls[f].invalid,
      );
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    this.status.set('sending');
    try {
      const result = await this.contact.send(this.form.getRawValue());
      this.status.set(result);
      if (result === 'sent') {
        this.form.reset();
        this.tried.set(false);
      }
    } catch {
      this.status.set('error');
    }
  }
}
