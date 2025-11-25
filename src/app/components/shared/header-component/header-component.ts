import { Component } from '@angular/core';
import { SarchComponent } from '../sarch-component/sarch-component';

@Component({
  selector: 'app-header-component',
  imports: [SarchComponent],
  templateUrl: './header-component.html',
  styleUrl: './header-component.css',
})
export class HeaderComponent {}
