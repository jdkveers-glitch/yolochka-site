import { useState } from 'react';
import type { FC } from 'react';

import { pluralize } from '../../../shared/lib/format';
import { Button } from '../../../shared/ui/button/button';
import { Checkbox } from '../../../shared/ui/checkbox/checkbox';
import { Icon } from '../../../shared/ui/icon/icon';
import { Select } from '../../../shared/ui/select/select';
import {
	COLOR_OPTIONS,
	DIAMETER_OPTIONS,
	MATERIAL_OPTIONS,
	PRICE_OPTIONS,
	SORT_OPTIONS,
	countActiveFilters,
} from '../model/filters';
import type { CatalogFilters } from '../model/filters';

import { FiltersDrawer } from './filters-drawer';

import s from './catalog-toolbar.module.scss';

interface CatalogToolbarProps {
	filters: CatalogFilters;
	total: number;
	onChange: (patch: Partial<CatalogFilters>) => void;
	onReset: () => void;
}

/* Панель фильтров: на компьютере в одну строку, на телефоне - кнопка и окно */
export const CatalogToolbar: FC<CatalogToolbarProps> = ({
	filters,
	total,
	onChange,
	onReset,
}) => {
	const [drawerOpen, setDrawerOpen] = useState(false);
	const activeCount = countActiveFilters(filters);
	const found = `Найдено: ${total} ${pluralize(total, [
		'игрушка',
		'игрушки',
		'игрушек',
	])}`;

	const select = (
		key: 'price' | 'diameter' | 'color' | 'material',
		label: string,
		options: typeof PRICE_OPTIONS
	) => (
		<Select
			label={label}
			emptyLabel={label}
			value={filters[key]}
			options={options}
			onChange={(value) =>
				onChange({ [key]: value } as Partial<CatalogFilters>)
			}
		/>
	);

	return (
		<>
			<div className={s.bar}>
				<span className={s.bar__title}>Фильтры</span>
				{select('price', 'Цена', PRICE_OPTIONS)}
				{select('diameter', 'Диаметр', DIAMETER_OPTIONS)}
				{select('color', 'Цвет', COLOR_OPTIONS)}
				{select('material', 'Материал', MATERIAL_OPTIONS)}
				<Checkbox
					label='Только новинки'
					checked={filters.onlyNew}
					onChange={(checked) => onChange({ onlyNew: checked })}
				/>
				<span className={s.bar__found}>{found}</span>
				<Select
					label='Сортировка'
					value={filters.sort}
					options={SORT_OPTIONS}
					onChange={(value) =>
						onChange({ sort: value as CatalogFilters['sort'] })
					}
				/>
			</div>

			<div className={s.mobile}>
				<div className={s.mobile__row}>
					<Button
						size='s'
						variant='ghost'
						aria-expanded={drawerOpen}
						onClick={() => setDrawerOpen(true)}>
						<Icon name='filters' size={18} />
						{activeCount > 0 ? `Фильтры (${activeCount})` : 'Фильтры'}
					</Button>
					<Select
						className={s.mobile__sort}
						label='Сортировка'
						value={filters.sort}
						options={SORT_OPTIONS}
						onChange={(value) =>
							onChange({ sort: value as CatalogFilters['sort'] })
						}
					/>
				</div>
				<p className={s.mobile__found}>{found}</p>
			</div>

			{drawerOpen && (
				<FiltersDrawer
					filters={filters}
					total={total}
					onChange={onChange}
					onReset={onReset}
					onClose={() => setDrawerOpen(false)}
				/>
			)}
		</>
	);
};
