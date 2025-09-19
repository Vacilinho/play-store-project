export interface GameCardModel {
    title: string,
    description: string,
    isFree: boolean,
    tag?: string,
    licence: string,
    console: 'PS4' | 'PS3' | 'PS2' | 'PS Vita',
    price: string,
    imgSrc: string,
}
