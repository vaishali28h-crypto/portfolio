import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-scroll-top',
  template: `
    <button type="button" aria-label="Back to top" [class.show]="visible()" (click)="toTop()">
      <svg
        aria-hidden="true"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M12 20V5M5 12l7-7 7 7" />
      </svg>
    </button>
  `,
  styles: `
    button {
      position: fixed;
      right: 22px;
      bottom: 22px;
      z-index: 10;
      display: grid;
      place-items: center;
      width: 50px;
      height: 50px;
      border: 0;
      border-radius: 50%;
      background: var(--accent);
      color: #fff;
      cursor: pointer;
      visibility: hidden;
      transform: scale(0);
      transition:
        transform 0.35s var(--spring),
        visibility 0.35s;
    }
    button.show {
      visibility: visible;
      transform: none;
    }
  `,
  host: { '(window:scroll)': 'onScroll()' },
})
export class ScrollTop {
  protected readonly visible = signal(false);

  /** Shows between the project tour and the contact form, so it never covers the form. */
  protected onScroll(): void {
    const top = (id: string) =>
      document.getElementById(id)?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;
    this.visible.set(
      top('about') < window.innerHeight * 0.5 && top('contact') > window.innerHeight - 90,
    );
  }

  protected toTop(): void {
    window.scrollTo({ top: 0 });
  }
}
