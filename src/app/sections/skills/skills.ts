import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { OTHER_SKILLS, SKILLS, SKILL_COLUMNS } from '../../data/portfolio.data';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  protected readonly columns = SKILL_COLUMNS;
  protected readonly skills = SKILLS;
  protected readonly otherSkills = OTHER_SKILLS;
  protected readonly picked = signal<string | null>(null);
  protected readonly seen = signal(false);

  private readonly table = viewChild.required<ElementRef<HTMLElement>>('table');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;
      // The dots bounce in the first time the table is reached
      const watcher = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        this.seen.set(true);
        watcher.disconnect();
      });
      watcher.observe(this.table().nativeElement);
      destroyRef.onDestroy(() => watcher.disconnect());
    });
  }

  protected toggle(name: string): void {
    this.picked.update((current) => (current === name ? null : name));
  }
}
