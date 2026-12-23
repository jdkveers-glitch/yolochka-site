import { useEffect } from 'react';
import type { FC } from 'react';

import { useBodyLock } from '../../../shared/lib/use-body-lock';
import { Button } from '../../../shared/ui/button/button';
import { Checkbox } from '../../../shared/ui/checkbox/checkbox';
import { Icon } from '../../../shared/ui/icon/icon';
import { Select } from '../../../shared/ui/select/select';
import {
	COLOR_OPTIONS,
	DIAMETER_OPTIONS,
	MATERIAL_OPTIONS,
	PRICE_OPTIONS,
} from '../model/filters';
import type { CatalogFilters } from '../model/filters';

import s from './filters-drawer.module.scss';

interface FiltersDrawerProps {
	filters: CatalogFilters;
	total: number;
	onChange: (patch: Partial<CatalogFilters>) => void;
	onReset: () => void;
	onClose: () => void;
}

/* Окно с фильтрами для мобильной версии */
export const FiltersDrawer: FC<FiltersDrawerProps> = ({
	filters,
	total,
	onChange,
	onReset,
	onClose,
}) => {
	useBodyLock(true);

	useEffect(() => {
		const handleKey = (event: KeyboardEvent) => {
			if (event.key === 'Escape') onClose();
		};
		document.addEventListener('keydown', handleKey);
		return () => document.removeEventListener('keydown', handleKey);
	}, [onClose]);

	const fields = [
		{ key: 'price', label: 'Цена', options: PRICE_OPTIONS },
		{ key: 'diameter', label: 'Диаметр', options: DIAMETER_OPTIONS },
		{ key: 'color', label: 'Цвет', options: COLOR_OPTIONS },
		{ key: 'material', label: 'Материал', options: MATERIAL_OPTIONS },
	] as const;

	return (
		<div
			className={s.drawer}
			role='dialog'
			aria-modal='true'
			aria-label='Фильтры'>
			<button
				className={s.drawer__overlay}
				type='button'
				aria-label='Закрыть фильтры'
				onClick={onClose}
			/>
			<div className={s.drawer__panel}>
				<div className={s.drawer__head}>
					<h2 className={s.drawer__title}>Фильтры</h2>
					<button
						className={s.drawer__close}
						type='button'
						aria-label='Закрыть'
						onClick={onClose}>
						<Icon name='close' size={22} />
					</button>
				</div>
				<div className={s.drawer__body}>
					{fields.map((field) => (
						<div key={field.key} className={s.drawer__field}>
							<span className={s.drawer__label}>{field.label}</span>
							<Select
								className={s.drawer__select}
								label={field.label}
								emptyLabel='Любой'
								value={filters[field.key]}
								options={field.options}
								onChange={(value) =>
									onChange({ [field.key]: value } as Partial<CatalogFilters>)
								}
							/>
						</div>
					))}
					<Checkbox
						label='Только новинки'
						checked={filters.onlyNew}
						onChange={(checked) => onChange({ onlyNew: checked })}
					/>
				</div>
				<div className={s.drawer__footer}>
					<Button full onClick={onClose}>
						{`Показать товары: ${total}`}
					</Button>
					<Button full variant='ghost' onClick={onReset}>
						Сбросить
					</Button>
				</div>
			</div>
		</div>
	);
};
