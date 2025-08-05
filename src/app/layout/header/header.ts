import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  AfterViewChecked,
  Component,
  Inject,
  PLATFORM_ID,
} from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header implements AfterViewChecked {
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  showHeader = false;
  showSideHeader = false;

  ngAfterViewChecked(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.checkScroll();

      window.addEventListener('scroll', () => {
        this.checkScroll();
        this.showSideHeader = false;
      });

      window.addEventListener('resize', () => {
        this.showSideHeader = false;
      });
    }
  }

  checkScroll() {
    if (isPlatformBrowser(this.platformId)) {
      this.showHeader = window.scrollY > window.innerHeight;
    }
  }

  setShowSideHeader(newState: boolean) {
    this.showSideHeader = newState;
  }
}
