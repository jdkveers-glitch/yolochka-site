import {
	CATEGORIES,
	isCategoryId,
} from '../../../entities/product/model/categories';
import { PRODUCTS } from '../../../entities/product/model/products';
import {
	COLOR_LABELS,
	MATERIAL_LABELS,
} from '../../../entities/product/model/types';
import type {
	CategoryId,
	Material,
	Product,
} from '../../../entities/product/model/types';
import type { ArtColor } from '../../../shared/ui/toy-art/toy-art';
import type { SelectOption } from '../../../shared/ui/select/select';

export type SortKey = 'popular' | 'price-asc' | 'price-desc' | 'new';
export type PriceKey = 'lt500' | '500-1000' | '1000-2000' | 'gt2000';
export type DiameterKey = 'small' | 'medium' | 'large';

export interface CatalogFilters {
	category: CategoryId | '';
	q: string;
	onlyNew: boolean;
	price: PriceKey | '';
	diameter: DiameterKey | '';
	color: ArtColor | '';
	material: Material | '';
	sort: SortKey;
}

export const PRICE_OPTIONS: SelectOption[] = [
	{ value: 'lt500', label: 'до 500 ₽' },
	{ value: '500-1000', label: '500-1000 ₽' },
	{ value: '1000-2000', label: '1000-2000 ₽' },
	{ value: 'gt2000', label: 'от 2000 ₽' },
];

export const DIAMETER_OPTIONS: SelectOption[] = [
	{ value: 'small', label: 'до 6 см' },
	{ value: 'medium', label: '8-9 см' },
	{ value: 'large', label: '10 см и больше' },
];

export const COLOR_OPTIONS: SelectOption[] = Object.entries(COLOR_LABELS).map(
	([value, label]) => ({ value, label })
);

export const MATERIAL_OPTIONS: SelectOption[] = Object.entries(
	MATERIAL_LABELS
).map(([value, label]) => ({ value, label }));

export const SORT_OPTIONS: SelectOption[] = [
	{ value: 'popular', label: 'Популярные' },
	{ value: 'price-asc', label: 'Сначала дешевле' },
	{ value: 'price-desc', label: 'Сначала дороже' },
	{ value: 'new', label: 'Сначала новинки' },
];

const oneOf = <T extends string>(
	value: string | null,
	options: SelectOption[]
): T | '' =>
	options.some((option) => option.value === value) ? (value as T) : '';

export const DEFAULT_FILTERS: CatalogFilters = {
	category: '',
	q: '',
	onlyNew: false,
	price: '',
	diameter: '',
	color: '',
	material: '',
	sort: 'popular',
};

/* Фильтры хранятся в адресе: их можно открыть по ссылке и вернуться кнопкой «Назад» */
export const parseFilters = (params: URLSearchParams): CatalogFilters => {
	const category = params.get('category');
	return {
		category: isCategoryId(category) ? category : '',
		q: params.get('q') ?? '',
		onlyNew: params.get('new') === '1',
		price: oneOf<PriceKey>(params.get('price'), PRICE_OPTIONS),
		diameter: oneOf<DiameterKey>(params.get('diameter'), DIAMETER_OPTIONS),
		color: oneOf<ArtColor>(params.get('color'), COLOR_OPTIONS),
		material: oneOf<Material>(params.get('material'), MATERIAL_OPTIONS),
		sort: oneOf<SortKey>(params.get('sort'), SORT_OPTIONS) || 'popular',
	};
};

export const serializeFilters = (filters: CatalogFilters): URLSearchParams => {
	const params = new URLSearchParams();
	if (filters.category) params.set('category', filters.category);
	if (filters.q) params.set('q', filters.q);
	if (filters.onlyNew) params.set('new', '1');
	if (filters.price) params.set('price', filters.price);
	if (filters.diameter) params.set('diameter', filters.diameter);
	if (filters.color) params.set('color', filters.color);
	if (filters.material) params.set('material', filters.material);
	if (filters.sort !== 'popular') params.set('sort', filters.sort);
	return params;
};

const matchesPrice = (price: number, key: PriceKey): boolean => {
	if (key === 'lt500') return price < 500;
	if (key === '500-1000') return price >= 500 && price <= 1000;
	if (key === '1000-2000') return price > 1000 && price <= 2000;
	return price > 2000;
};

const matchesDiameter = (
	diameter: number | null,
	key: DiameterKey
): boolean => {
	if (diameter === null) return false;
	if (key === 'small') return diameter <= 6;
	if (key === 'medium') return diameter > 6 && diameter < 10;
	return diameter >= 10;
};

export const applyFilters = (filters: CatalogFilters): Product[] => {
	const query = filters.q.trim().toLowerCase();
	const categoryName = (id: CategoryId) =>
		CATEGORIES.find((category) => category.id === id)?.name.toLowerCase() ?? '';

	const result = PRODUCTS.filter((product) => {
		if (filters.category && product.categoryId !== filters.category)
			return false;
		if (filters.onlyNew && !product.isNew) return false;
		if (filters.price && !matchesPrice(product.price, filters.price))
			return false;
		if (
			filters.diameter &&
			!matchesDiameter(product.diameter, filters.diameter)
		)
			return false;
		if (filters.color && product.art.color !== filters.color) return false;
		if (filters.material && product.material !== filters.material) return false;
		if (query) {
			const haystack = `${product.name} ${categoryName(product.categoryId)} ${
				product.details
			}`.toLowerCase();
			if (!haystack.includes(query)) return false;
		}
		return true;
	});

	if (filters.sort === 'price-asc')
		return [...result].sort((a, b) => a.price - b.price);
	if (filters.sort === 'price-desc')
		return [...result].sort((a, b) => b.price - a.price);
	if (filters.sort === 'new') {
		return [...result].sort(
			(a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew))
		);
	}
	return result;
};

/* Сколько фильтров из панели включено (для счётчика на кнопке в мобильной версии) */
export const countActiveFilters = (filters: CatalogFilters): number =>
	[
		filters.onlyNew,
		filters.price,
		filters.diameter,
		filters.color,
		filters.material,
	].filter(Boolean).length;
