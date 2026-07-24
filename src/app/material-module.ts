import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTableModule } from '@angular/material/table';
import { MatStepperModule } from '@angular/material/stepper';

@NgModule({
  declarations: [],
  imports: [
    CommonModule, FormsModule,
    MatToolbarModule, MatButtonModule, MatIconModule, MatMenuModule, MatExpansionModule,
    MatSlideToggleModule, MatListModule, MatGridListModule, MatCardModule, MatChipsModule,
    MatFormFieldModule, MatSelectModule, MatCheckboxModule, MatTableModule, MatStepperModule, 
    MatInputModule
  ],
  exports: [
    CommonModule, FormsModule,
    MatToolbarModule, MatButtonModule, MatIconModule, MatMenuModule, MatExpansionModule,
    MatSlideToggleModule, MatListModule, MatGridListModule, MatCardModule, MatChipsModule,
    MatFormFieldModule, MatSelectModule, MatCheckboxModule, MatTableModule, MatStepperModule,
    MatInputModule
  ]
})
export class MaterialModule { }
