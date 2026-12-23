import { PRODUCTS } from './products';
import type { CategoryId, Product } from './types';

export const getProduct = (id: string | undefined): Product | undefined =>
	PRODUCTS.find((product) => product.id === id);

export const countByCategory = (id: CategoryId): number =>
	PRODUCTS.filter((product) => product.categoryId === id).length;

/* Размер скидки в процентах */
export const getDiscount = (product: Product): number =>
	product.oldPrice
		? Math.round((1 - product.price / product.oldPrice) * 100)
		: 0;

/* Подборка для главной: хит, новинки и набор со скидкой */
export const FEATURED_IDS = [
	'zvezda-klina',
	'moroz-na-stekle',
	'nabor-severnoe-siyanie',
	'kolokolchik-rozhdestvo',
];

export const getFeatured = (): Product[] =>
	FEATURED_IDS.map((id) => getProduct(id)).filter(
		(product): product is Product => Boolean(product)
	);
