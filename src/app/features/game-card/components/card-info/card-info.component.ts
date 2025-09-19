import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-info',
  standalone: true,
  imports: [],
  templateUrl: './card-info.component.html',
  styleUrl: './card-info.component.scss'
})
export class CardInfoComponent {
  @Input() title: string = '';
  @Input() description: string = '';
  @Input() console: string = '';
  @Input() tag?: string = '';
  @Input() price: string = '';
  @Input() isFree: boolean = false;
}
