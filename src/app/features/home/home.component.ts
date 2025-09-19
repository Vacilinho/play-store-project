import { Component } from '@angular/core';
import { GameCardComponent } from "../game-card/game-card.component";
import { GameCardModel } from '../game-card/models/internal/game-card.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [GameCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  public gameCards: GameCardModel[] = [
    {
      title: 'Assassin\'s Creed: Valhalla',
      description: 'Assassin\'s Creed Valhalla is an action-adventure game in which you are a Viking warrior raised on tales of battle and glory.',
      isFree: false,
      tag: 'Action',
      licence: 'EULA',
      console: 'PS4',
      imgSrc: './/src/assets/cover/ac-cover.jpg',
      price: '54,90',
    },
    {
      title: 'Battlefield 1',
      description: 'Battlefield™ 1 takes you back to The Great War, WW1, where new technology and worldwide conflict changed the face of warfare forever.',
      isFree: false,
      tag: 'FPS',
      licence: 'EULA',
      console: 'PS4',
      imgSrc: './/src/assets/cover/bt-1.jpg',
      price: '54,90',
    },
    {
      title: 'Battlefield 4',
      description: 'Battlefield 4™ Premium Edition gives you new maps, modes, and more in one simple package. Complete challenging assignments to unlock new weapons.',
      isFree: false,
      tag: 'FPS',
      licence: 'EULA',
      console: 'PS Vita',
      imgSrc: './/src/assets/cover/bt-4.jpg',
      price: '64,90',
    },
  ]
}
