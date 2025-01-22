import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import {ViewDesktopComponent} from './main-layout/view-desktop/view-desktop.component';
import {ViewMobileComponent} from './main-layout/view-mobile/view-mobile.component';
import {BreakpointsService} from './core/breakpoint.service';
import {HeaderComponent} from './main-layout/header/header.component';

@Component({
  selector: 'app-root',
  imports: [
    ViewDesktopComponent,
    NgIf,
    ViewMobileComponent,
    HeaderComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'HelpMeFridge';
  isMobile: boolean = false;
  selectedSection: string = 'fridge';

  constructor(private breakpointsService: BreakpointsService) {}

  ngOnInit(): void {
    this.breakpointsService.isMobile$.subscribe((isMobile: boolean) => {
      this.isMobile = isMobile;
    });
  }

  selectSection(section: string): void {
    this.selectedSection = section;
  }
}
