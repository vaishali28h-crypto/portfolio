import { Component } from '@angular/core';
import { MILESTONES } from '../../data/portfolio.data';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  protected readonly milestones = MILESTONES;
}
