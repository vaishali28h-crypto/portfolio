import { Component, input } from '@angular/core';
import { ProjectId } from '../data/models';

@Component({
  selector: 'app-project-icon',
  template: `
    @switch (id()) {
      @case ('prep') {
        <svg
          aria-hidden="true"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        >
          <path d="M12 21v-7M12 14L7 9M12 14l5-5"></path>
          <circle cx="6" cy="7" r="2.5"></circle>
          <circle cx="18" cy="7" r="2.5"></circle>
        </svg>
      }
      @case ('swiggy') {
        <svg
          aria-hidden="true"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M3 21h18M5 21v-6h3v6M10.500 21V10h3v11M16 21V4h3v17"></path>
        </svg>
      }
      @case ('trends') {
        <svg
          aria-hidden="true"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M3 18l5-7 4 4 8-10M20 10V5h-5"></path>
        </svg>
      }
      @case ('voxi') {
        <svg
          aria-hidden="true"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        >
          <rect x="9" y="2.500" width="6" height="11" rx="3"></rect>
          <path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M8.500 21h7"></path>
        </svg>
      }
      @case ('forecast') {
        <svg
          aria-hidden="true"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path
            d="M12 21v-9M12 12c0-4.500-3-7-8-7 0 4.500 3 7 8 7zM12 16c0-4 2.800-6 8-6 0 4-2.800 6-8 6z"
          ></path>
        </svg>
      }
      @case ('doorbell') {
        <svg
          aria-hidden="true"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M6 16v-5.500a6 6 0 0 1 12 0V16l2 2H4zM10 21h4M12 4.500V3"></path>
        </svg>
      }
    }
  `,
  styles: `
    :host,
    svg {
      display: block;
    }
  `,
})
export class ProjectIcon {
  readonly id = input.required<ProjectId>();
}
