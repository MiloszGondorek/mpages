import {
  AfterViewChecked,
  Component,
  ElementRef,
  Input,
  ViewChild,
  Inject,
  PLATFORM_ID,
  OnDestroy,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-service',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './service.html',
  styleUrl: './service.scss',
})
export class Service implements AfterViewChecked, OnDestroy {
  @Input() data!: ServiceData;

  @ViewChild('serviceContainer')
  serviceContainer!: ElementRef<HTMLElement>;

  @ViewChild('parentContainer')
  parentContainer!: ElementRef<HTMLElement>;

  private resizeListener?: () => void;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewChecked(): void {
    this.setHeight();

    if (isPlatformBrowser(this.platformId)) {
      // Remove existing listener to avoid duplicates
      if (this.resizeListener) {
        window.removeEventListener('resize', this.resizeListener);
      }

      this.resizeListener = () => {
        this.setHeight();
      };

      window.addEventListener('resize', this.resizeListener);
    }
  }

  setServiceIndex(service: HTMLElement, desc: HTMLElement) {
    service.style.zIndex = '2';

    desc.style.maxHeight =
      desc.getElementsByTagName('p')[0].scrollHeight + 'px';

    service.getElementsByTagName('img')[0].parentElement!.style.marginBottom =
      -service.scrollHeight / 2 + 'px';
    this.setHeight();
  }

  resetServiceIndex(service: HTMLElement, desc: HTMLElement) {
    service.style.zIndex = '1';
    desc.style.maxHeight = '0px';

    service.getElementsByTagName('img')[0].parentElement!.style.marginBottom =
      '0px';
    this.setHeight();
  }

  setHeight() {
    this.parentContainer.nativeElement.style.minHeight =
      this.parentContainer.nativeElement.scrollWidth + 'px';
  }

  goToLink() {
    if (this.data.link) {
      window.open(this.data.link);
    }
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId) && this.resizeListener) {
      window.removeEventListener('resize', this.resizeListener);
    }
  }
}

export interface ServiceData {
  icon: string;
  header: string;
  number: string;
  description: string;
  link?: string;
}
