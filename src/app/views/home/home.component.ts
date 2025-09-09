import { Component } from '@angular/core';

@Component({
  selector: 'home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})

export class HomeComponent {
  constructor() {
    console.log("Home constructor");
  }

  ngOnInit() {
    console.log("Home ngOnInit");
  }
}
