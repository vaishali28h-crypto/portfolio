import { Component, signal } from '@angular/core';
import { SITE } from '../../data/site.config';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css',
  host: {
    '(document:keydown.escape)': 'open.set(false)',
    '(window:scroll)': 'onScroll()',
  },
})
export class Header {
  protected readonly site = SITE;
  protected readonly open = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly links = [
    { id: 'projects', label: 'Projects' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'contact', label: 'Contact' },
  ];

  protected onScroll(): void {
    this.scrolled.set(window.scrollY > 20);
  }
}
