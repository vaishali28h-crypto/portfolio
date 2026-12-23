import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import type { CityHandle } from '../../city/data-city';
import { ProjectId } from '../../data/models';
import { PROJECTS } from '../../data/portfolio.data';
import { SITE } from '../../data/site.config';
import { ProjectIcon } from '../../shared/project-icon';

/** The opening screen and the project tour. Scrolling moves the 3D city. */
@Component({
  selector: 'app-journey',
  imports: [ProjectIcon],
  templateUrl: './journey.html',
  styleUrl: './journey.css',
  host: { '(window:scroll)': 'track()', '(window:resize)': 'track()' },
})
export class Journey {
  protected readonly projects = PROJECTS;
  protected readonly site = SITE;
  protected readonly active = signal<ProjectId | null>(null);
  protected readonly cityState = signal<'loading' | 'ready' | 'unavailable'>('loading');

  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('city');
  private readonly stops = viewChildren<ElementRef<HTMLElement>>('stop');
  private city?: CityHandle;
  private destroyed = false;

  constructor() {
    afterNextRender(() => this.startCity());
    inject(DestroyRef).onDestroy(() => {
      this.destroyed = true;
      this.city?.destroy();
    });
  }

  /** The 3D code is large, so it loads after the text is on screen. */
  private async startCity(): Promise<void> {
    // Visitors on data saver get the still picture, not the 3D download
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (connection?.saveData) {
      this.cityState.set('unavailable');
      return;
    }

    try {
      const { createDataCity } = await import('../../city/data-city');
      if (this.destroyed) return;
      this.city = createDataCity(this.canvas().nativeElement, (id) => this.goTo(id));
      this.cityState.set('ready');
      this.track();
      this.city.select(this.active());
    } catch {
      // No WebGL on this device: a still picture of the city stays in place
      this.cityState.set('unavailable');
    }
  }

  /** City above the text, as on upright phones and tablets. Matches journey.css. */
  private stacked(): boolean {
    return window.innerWidth <= 860 && window.innerHeight >= window.innerWidth;
  }

  /** Finds which project the visitor has scrolled to. */
  protected track(): void {
    const line = window.innerHeight * (this.stacked() ? 0.72 : 0.55);
    let current: ProjectId | null = null;
    this.stops().forEach((stop, i) => {
      if (stop.nativeElement.getBoundingClientRect().top < line) current = this.projects[i].id;
    });
    if (current === this.active()) return;
    this.active.set(current);
    this.city?.select(current);
  }

  protected goTo(id: ProjectId): void {
    const index = this.projects.findIndex((project) => project.id === id);
    this.stops()[index]?.nativeElement.scrollIntoView({
      block: this.stacked() ? 'start' : 'center',
    });
  }

  protected toStart(): void {
    window.scrollTo({ top: 0 });
  }
}
