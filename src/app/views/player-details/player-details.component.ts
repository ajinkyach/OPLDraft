import { Component } from '@angular/core';

@Component({
  selector: 'player-details',
  imports: [],
  templateUrl: './player-details.component.html',
  styleUrl: './player-details.component.scss'
})

export class PlayerDetailsComponent {
  constructor() {
    console.log("Player Details constructor");
  }

  ngOnInit() {
    console.log("Player Details ngOnInit");
  }
}
