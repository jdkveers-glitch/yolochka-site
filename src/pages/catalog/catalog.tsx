import type { FC } from 'react';
import { useSearchParams } from 'react-router-dom';

import { getCategory } from '../../entities/product/model/categories';
import { CatalogToolbar } from '../../features/catalog-filters/ui/catalog-toolbar';
import { useCatalogFilters } from '../../features/catalog-filters/model/use-catalog-filters';
import { ROUTES } from '../../shared/config/site';
import { Breadcrumbs } from '../../shared/ui/breadcrumbs/breadcrumbs';
import { Button } from '../../shared/ui/button/button';
import { Container } from '../../shared/ui/container/container';
import { CatalogGrid } from '../../widgets/catalog-grid/ui/catalog-grid';
import { CategoriesSection } from '../../widgets/categories/ui/categories-section';

import s from './catalog.module.scss';

export const Catalog: FC = () => {
	const { filters, products, update, reset } = useCatalogFilters();
	const [params] = useSearchParams();

	const crumbs = [
		{ label: 'Главная', to: ROUTES.home },
		{ label: 'Каталог', to: filters.category ? ROUTES.catalog : undefined },
		...(filters.category
			? [{ label: getCategory(filters.category).name }]
			: []),
	];

	return (
		<>
			<Container>
				<div className={s.head}>
					<Breadcrumbs items={crumbs} />
					<h1 className={s.head__title}>Ассортимент ёлочных игрушек</h1>
					<p className={s.head__lead}>
						Стеклянные игрушки ручной росписи: от верхушек до бус. Выберите
						категорию или уточните подбор фильтрами.
					</p>
					{filters.q && (
						<p className={s.head__query}>
							Результаты поиска: «{filters.q}»
							<Button
								size='s'
								variant='ghost'
								onClick={() => update({ q: '' })}>
								Очистить
							</Button>
						</p>
					)}
				</div>
			</Container>

			<CategoriesSection activeId={filters.category} desktopOnly />

			<Container>
				<div className={s.toolbar}>
					<CatalogToolbar
						filters={filters}
						total={products.length}
						onChange={update}
						onReset={reset}
					/>
				</div>
				{/* key сбрасывает счётчик «Показать ещё» при смене фильтров */}
				<CatalogGrid
					key={params.toString()}
					products={products}
					onReset={reset}
				/>
			</Container>
		</>
	);
};
