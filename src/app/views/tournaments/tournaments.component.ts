import { Component } from '@angular/core';

@Component({
  selector: 'tournaments',
  imports: [],
  templateUrl: './tournaments.component.html',
  styleUrl: './tournaments.component.scss'
})

export class TournamentsComponent {
  constructor() {
    console.log("Tournament constructor");
  }

  ngOnInit() {
    console.log("Tournament ngOnInit");
  }
}
