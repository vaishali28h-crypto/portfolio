import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { Certificate } from '../../data/models';
import { ALSO_COMPLETED, CERTIFICATES } from '../../data/portfolio.data';

@Component({
  selector: 'app-certificates',
  templateUrl: './certificates.html',
  styleUrl: './certificates.css',
})
export class Certificates {
  protected readonly certificates = CERTIFICATES;
  protected readonly alsoCompleted = ALSO_COMPLETED;
  protected readonly preview = signal<Certificate | null>(null);

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected small(certificate: Certificate): string {
    return certificate.image.replace('.webp', '-700.webp');
  }

  protected open(certificate: Certificate): void {
    this.preview.set(certificate);
    this.dialog().nativeElement.showModal();
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  /** A click on the dark area around the preview closes it. */
  protected onDialogClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }
}
