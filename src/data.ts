import type { LucideIcon } from 'lucide-react';
import { Bird, Cat, Circle, Dog, Fish, Flower, Heart, Leaf, PawPrint, Rabbit, Sparkles, Smile, Star, Sun, Triangle } from 'lucide-react';

export type Mood = 'Радость' | 'Открытие' | 'Нежность' | 'Удивление';
export type Section = 'home' | 'adventures' | 'observe';

export interface DiaryEntry {
  id: string;
  date: string;
  title: string;
  text: string;
  mood: Mood;
}

export interface Pet {
  id: string;
  name: string;
  species: string;
  breed: string;
  age: string;
  photo: string;
  tagline: string;
  entries: DiaryEntry[];
}

export interface DogProfile extends Pet {
  moments: Moment[];
  favoriteAdventureIds: string[];
  completedAdventureIds: string[];
  observations: Observation[];
}

export interface Moment {
  id: string;
  date: string;
  title: string;
  description: string;
  image?: string;
  isExample?: boolean;
}

export interface Adventure {
  id: string;
  title: string;
  description: string;
  image: string;
  detail: string;
}

export interface Observation {
  id: string;
  text: string;
  comment: string;
  image?: string;
  symbol?: string;
}

export const OBSERVATION_SYMBOLS: LucideIcon[] = [PawPrint, Sparkles, Flower, Leaf, Star, Circle, Triangle, Sun];

export function observationSymbol(symbol: string | undefined): LucideIcon {
  const index = Number(symbol);
  return Number.isInteger(index) && index >= 0 && index < OBSERVATION_SYMBOLS.length ? OBSERVATION_SYMBOLS[index] : PawPrint;
}

export function pickObservationSymbol(previousId?: string): string {
  const candidates = OBSERVATION_SYMBOLS.map((_, index) => String(index)).filter((id) => id !== previousId);
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export interface CareTask {
  id: string;
  title: string;
  comment: string;
  image?: string;
}

export interface CareMoment {
  id: string;
  title: string;
  date: string;
  comment: string;
  image?: string;
}

export const SPECIES_OPTIONS = ['Собака', 'Кот', 'Кошка', 'Кролик', 'Птица', 'Рыбка', 'Другой зверь'];

export const MOOD_OPTIONS: Mood[] = ['Радость', 'Открытие', 'Нежность', 'Удивление'];

export const SPECIES_ICONS: Record<string, LucideIcon> = {
  Собака: Dog,
  Кот: Cat,
  Кошка: Cat,
  Кролик: Rabbit,
  Птица: Bird,
  Рыбка: Fish,
};

export const DEFAULT_SPECIES_ICON: LucideIcon = PawPrint;

export const MOOD_META: Record<Mood, { icon: LucideIcon; classes: string }> = {
  Радость: { icon: Smile, classes: 'bg-tobacco-100 text-tobacco-600' },
  Открытие: { icon: Sparkles, classes: 'bg-olive-100 text-olive-600' },
  Нежность: { icon: Heart, classes: 'bg-paper-200 text-charcoal-600' },
  Удивление: { icon: Sparkles, classes: 'bg-paper-200 text-charcoal-600' },
};

export const HUSKY_PHOTO =
  'https://images.pexels.com/photos/19612809/pexels-photo-19612809.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export const HERO_PHOTO =
  'https://images.pexels.com/photos/31080779/pexels-photo-31080779.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export const ADVENTURES: Adventure[] = [
  {
    id: 'forest-route',
    title: 'Отправиться по новому маршруту',
    description: 'Пусть сегодня дорога будет другой',
    detail: 'Выберите тропу, на которой вы ещё не были. Иногда лучший план — свернуть туда, где пахнет мхом и дождём.',
    image: 'https://images.pexels.com/photos/3225479/pexels-photo-3225479.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'meet-dawn',
    title: 'Встретить рассвет',
    description: 'Ради этого стоит встать пораньше',
    detail: 'Термос, плед и тихое место у воды. Первые минуты дня особенно хорошо разделять вдвоём.',
    image: 'https://images.pexels.com/photos/2762180/pexels-photo-2762180.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'out-of-town',
    title: 'Поехать за город',
    description: 'За лесом, за тишиной, за приключениями',
    detail: 'Небольшая поездка без плотного расписания. Возьмите воду и оставьте место для случайных остановок.',
    image: 'https://images.pexels.com/photos/247522/pexels-photo-247522.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'water-walk',
    title: 'Устроить водную прогулку',
    description: 'Пляж — это тоже счастье',
    detail: 'Найдите тихий берег, где можно просто слушать воду и смотреть, как ваш бро исследует новый запах.',
    image: 'https://images.pexels.com/photos/13454742/pexels-photo-13454742.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'picnic',
    title: 'Устроить пикник',
    description: 'Еда вкуснее на свежем воздухе',
    detail: 'Соберите простую корзину и отправляйтесь в ближайший парк. Сложные планы здесь не нужны.',
    image: 'https://images.pexels.com/photos/4943807/pexels-photo-4943807.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'new-place',
    title: 'Показать новое место',
    description: 'Город тоже умеет удивлять',
    detail: 'Новая улица, двор или тихая набережная. Смотрите на знакомый город внимательнее.',
    image: 'https://images.pexels.com/photos/2537648/pexels-photo-2537648.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'autumn-walk',
    title: 'Поймать золотой час',
    description: 'Пока листья не решили всё за нас',
    detail: 'Выйдите на прогулку перед закатом, когда свет становится мягким и даже обычная дорожка похожа на кино.',
    image: 'https://images.pexels.com/photos/29013590/pexels-photo-29013590.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'long-trail',
    title: 'Пройти дальше обычного',
    description: 'Сегодня можно не спешить домой',
    detail: 'Выберите знакомую прогулку и просто продлите её на двадцать минут. Иногда этого достаточно для новой истории.',
    image: 'https://images.pexels.com/photos/11143806/pexels-photo-11143806.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'winter-path',
    title: 'Найти первый снег',
    description: 'Белая страница для двоих',
    detail: 'Пусть это будет короткая прогулка без цели. Первый снег всегда лучше встречать с тем, кто радуется ему искренне.',
    image: 'https://images.pexels.com/photos/15229810/pexels-photo-15229810.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'quiet-lake',
    title: 'Посидеть у озера',
    description: 'Ничего не делать — тоже план',
    detail: 'Приезжайте к воде, сядьте рядом и оставьте день без задач. Иногда близость выглядит именно так.',
    image: 'https://images.pexels.com/photos/2757055/pexels-photo-2757055.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'road-trip',
    title: 'Сесть в машину без маршрута',
    description: 'Посмотрим, где окажемся',
    detail: 'Выберите направление, а не точку назначения. Остановитесь там, где хочется выйти и оглядеться.',
    image: 'https://images.pexels.com/photos/2469080/pexels-photo-2469080.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'mountain-air',
    title: 'Подышать горным воздухом',
    description: 'Выше только настроение',
    detail: 'Небольшой подъём, много пауз и вид, ради которого не жалко устать. Главное — идти в своём темпе.',
    image: 'https://images.pexels.com/photos/17480421/pexels-photo-17480421.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];
