export interface TarotCard {
  id: string;
  name: string;
  arcana: 'major' | 'minor';
  suit?: 'wands' | 'cups' | 'swords' | 'pentacles';
  number: number;
  imageUrl: string;
  keywords: string[];
  uprightMeaning: string;
  reversedMeaning: string;
}

export interface TarotSpread {
  id: string;
  name: string;
  description: string;
  cardCount: number;
  coinCost: number;
  iconName: string;
}

export interface ReadingResult {
  id: string;
  spreadId: string;
  createdAt: string;
  cards: {
    card: TarotCard;
    isReversed: boolean;
    positionName: string;
  }[];
  summaryNote?: string;
}
