import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Service, ServiceData } from './service/service';
import { Project } from './project/project';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, Service],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
