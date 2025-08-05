import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-footer-link',
  imports: [],
  templateUrl: './footer-link.html',
  styleUrl: './footer-link.scss',
})
export class FooterLink {
  @Input() data!: FooterLinkData;
}

export interface FooterLinkData {
  imgMain: string;
  imgHover: string;
  link: string;
}
