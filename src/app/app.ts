import { Component } from '@angular/core';
import { Header } from './layout/header/header';
import { ScrollTop } from './layout/scroll-top/scroll-top';
import { About } from './sections/about/about';
import { Certificates } from './sections/certificates/certificates';
import { Contact } from './sections/contact/contact';
import { Experience } from './sections/experience/experience';
import { Journey } from './sections/journey/journey';
import { Skills } from './sections/skills/skills';

@Component({
  selector: 'app-root',
  imports: [Header, Journey, About, Skills, Experience, Certificates, Contact, ScrollTop],
  template: `
    <app-header />
    <main>
      <app-journey />
      <app-about />
      <app-skills />
      <app-experience />
      <app-certificates />
      <app-contact />
    </main>
    <app-scroll-top />
  `,
})
export class App {}
