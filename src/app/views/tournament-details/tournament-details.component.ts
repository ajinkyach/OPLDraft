import { Component } from '@angular/core';

@Component({
  selector: 'tournament-details',
  imports: [],
  templateUrl: './tournament-details.component.html',
  styleUrl: './tournament-details.component.scss'
})

export class TournamentDetailsComponent {
  constructor() {
    console.log("Tournament Details constructor");
  }

  ngOnInit() {
    console.log("Tournament Details ngOnInit");
  }
}
