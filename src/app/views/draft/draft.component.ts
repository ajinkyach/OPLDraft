import { Component } from '@angular/core';

@Component({
  selector: 'draft',
  imports: [],
  templateUrl: './draft.component.html',
  styleUrl: './draft.component.scss'
})

export class DraftComponent {
  constructor() {
    console.log("Draft constructor");
  }

  ngOnInit() {
    console.log("Draft ngOnInit");
  }
}
