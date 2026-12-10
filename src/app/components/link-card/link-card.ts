import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-link-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './link-card.html',
  styleUrl: './link-card.scss'
})
export class LinkCardComponent {
  @Input() item: any;
}
