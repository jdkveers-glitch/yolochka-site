import type {
	ArtColor,
	ArtKind,
	ArtPattern,
} from '../../../shared/ui/toy-art/toy-art';

export type CategoryId =
	| 'toppers'
	| 'balls'
	| 'shaped'
	| 'garlands'
	| 'sets'
	| 'beads'
	| 'mounted';

export type Material = 'glass' | 'matte' | 'painted';

export interface Category {
	id: CategoryId;
	name: string;
	/* Короткое название для чипов в мобильной шапке */
	shortName: string;
	art: { kind: ArtKind; color: ArtColor };
}

export interface Product {
	id: string;
	article: string;
	name: string;
	categoryId: CategoryId;
	art: { kind: ArtKind; color: ArtColor; pattern?: ArtPattern };
	/* Диаметр или высота в сантиметрах; у гирлянд и бус не задан */
	diameter: number | null;
	material: Material;
	details: string;
	price: number;
	oldPrice?: number;
	isNew?: boolean;
	isHit?: boolean;
}

export const MATERIAL_LABELS: Record<Material, string> = {
	glass: 'Стекло',
	matte: 'Матовое стекло',
	painted: 'Ручная роспись',
};

export const COLOR_LABELS: Record<ArtColor, string> = {
	red: 'Красный',
	blue: 'Синий',
	gold: 'Золотой',
	silver: 'Серебряный',
	green: 'Зелёный',
	white: 'Белый',
};
