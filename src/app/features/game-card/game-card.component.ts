import { Component, Input } from '@angular/core';
import { GameCardModel } from './models/internal/game-card.model';
import { CardInfoComponent } from "./components/card-info/card-info.component";

@Component({
  selector: 'app-game-card',
  standalone: true,
  imports: [CardInfoComponent],
  templateUrl: './game-card.component.html',
  styleUrl: './game-card.component.scss'
})
export class GameCardComponent {
  @Input() gameCards: GameCardModel = {} as GameCardModel;

  constructor() { }


}
