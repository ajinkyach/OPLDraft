import { Component } from '@angular/core';

@Component({
  selector: 'team-details',
  imports: [],
  templateUrl: './team-details.component.html',
  styleUrl: './team-details.component.scss'
})

export class TeamDetailsComponent {
  constructor() {
    console.log("Team Details constructor");
  }

  ngOnInit() {
    console.log("Team Details ngOnInit");
  }
}
