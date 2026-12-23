import clsx from 'clsx';
import type { FC } from 'react';

import { CategoryTile } from '../../../entities/product/ui/category-tile/category-tile';
import { CATEGORIES } from '../../../entities/product/model/categories';
import { countByCategory } from '../../../entities/product/model/selectors';
import { ROUTES } from '../../../shared/config/site';
import { pluralize } from '../../../shared/lib/format';
import { Container } from '../../../shared/ui/container/container';
import { SectionHead } from '../../../shared/ui/section-head/section-head';

import s from './categories-section.module.scss';

interface CategoriesSectionProps {
	/* Выбранная категория (подсвечивается в каталоге) */
	activeId?: string;
	/* Заголовок и ссылка нужны на главной; в каталоге плитки идут без них */
	withHead?: boolean;
	/* В каталоге на телефоне вместо плиток работают чипы в шапке */
	desktopOnly?: boolean;
}

export const CategoriesSection: FC<CategoriesSectionProps> = ({
	activeId,
	withHead,
	desktopOnly,
}) => (
	<section
		className={clsx(s.categories, desktopOnly && s.categories_desktop)}
		aria-label='Категории'>
		<Container>
			{withHead && (
				<SectionHead
					title='Категории'
					linkLabel='Весь каталог'
					linkTo={ROUTES.catalog}
				/>
			)}
			<ul className={s.categories__grid}>
				{CATEGORIES.map((category) => {
					const count = countByCategory(category.id);
					const active = activeId === category.id;
					return (
						<li key={category.id}>
							<CategoryTile
								name={category.name}
								note={`${count} ${pluralize(count, [
									'товар',
									'товара',
									'товаров',
								])}`}
								to={
									active
										? ROUTES.catalog
										: `${ROUTES.catalog}?category=${category.id}`
								}
								art={category.art}
								active={active}
							/>
						</li>
					);
				})}
				<li className={s['categories__all']}>
					<CategoryTile
						name='Весь каталог'
						note='Все категории'
						to={ROUTES.catalog}
						art={{ kind: 'set', color: 'green' }}
						active={!activeId && !withHead}
					/>
				</li>
			</ul>
		</Container>
	</section>
);
