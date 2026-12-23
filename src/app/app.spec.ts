import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { CERTIFICATES, PROJECTS, SKILLS, SKILL_COLUMNS } from './data/portfolio.data';
import { ContactService } from './services/contact.service';

describe('Portfolio', () => {
  async function render() {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('shows the name and every project', async () => {
    const page = await render();
    expect(page.querySelector('h1')?.textContent).toContain('Vaishali');
    PROJECTS.forEach((project) => expect(page.textContent).toContain(project.title));
  });

  it('shows the updated project list', async () => {
    const text = (await render()).textContent ?? '';
    expect(text).toContain('Enhanced Demand Forecasting System for Agricultural Supply Chain');
    expect(text).toContain('Smart Doorbell System');
    expect(text).not.toMatch(/quantum|parking|traffic/i);
  });

  it('gives every certificate a preview button', async () => {
    const page = await render();
    expect(page.querySelectorAll('#certificates .view').length).toBe(CERTIFICATES.length);
    expect(page.textContent).toContain('IBM Virtual Internship Certificate');
  });

  it('has a section for every menu link', async () => {
    const page = await render();
    const links = [...page.querySelectorAll<HTMLAnchorElement>('nav a')];
    expect(links.length).toBe(6);
    links.forEach((link) => expect(page.querySelector(link.getAttribute('href')!)).toBeTruthy());
  });

  it('only marks skills in columns that exist', () => {
    const ids = SKILL_COLUMNS.map((column) => column.id);
    SKILLS.flatMap((skill) => skill.usedIn).forEach((id) => expect(ids).toContain(id));
  });

  it('builds a safe email link', () => {
    const link = TestBed.inject(ContactService).mailLink({
      name: 'A & B',
      email: 'a@b.com',
      message: 'Hello?\nLine two',
    });
    expect(link).toContain('subject=Portfolio%20message%20from%20A%20%26%20B');
    expect(link).toContain('Hello%3F%0ALine%20two');
  });
});
