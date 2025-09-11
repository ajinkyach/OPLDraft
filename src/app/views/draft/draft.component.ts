import { Component } from '@angular/core';

import { MaterialModule } from '../../material-module';
import { PlayersComponent } from '../players/players.component';

@Component({
  selector: 'draft',
  imports: [MaterialModule],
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
