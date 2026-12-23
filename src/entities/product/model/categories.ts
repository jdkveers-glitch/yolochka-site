import type { Category, CategoryId } from './types';

export const CATEGORIES: Category[] = [
	{
		id: 'toppers',
		name: 'Верхушки',
		shortName: 'Верхушки',
		art: { kind: 'topper', color: 'red' },
	},
	{
		id: 'balls',
		name: 'Шары',
		shortName: 'Шары',
		art: { kind: 'ball', color: 'blue' },
	},
	{
		id: 'shaped',
		name: 'Формовые изделия',
		shortName: 'Формовые',
		art: { kind: 'bell', color: 'gold' },
	},
	{
		id: 'garlands',
		name: 'Гирлянды',
		shortName: 'Гирлянды',
		art: { kind: 'garland', color: 'green' },
	},
	{
		id: 'sets',
		name: 'Наборы',
		shortName: 'Наборы',
		art: { kind: 'set', color: 'red' },
	},
	{
		id: 'beads',
		name: 'Бусы',
		shortName: 'Бусы',
		art: { kind: 'beads', color: 'silver' },
	},
	{
		id: 'mounted',
		name: 'Монтажные игрушки',
		shortName: 'Монтажные',
		art: { kind: 'clock', color: 'gold' },
	},
];

export const getCategory = (id: CategoryId): Category =>
	CATEGORIES.find((category) => category.id === id) ?? CATEGORIES[0];

export const isCategoryId = (value: string | null): value is CategoryId =>
	CATEGORIES.some((category) => category.id === value);
