import { useState } from 'react';
import type { FC } from 'react';

import { ProductCard } from '../../../entities/product/ui/product-card/product-card';
import type { Product } from '../../../entities/product/model/types';
import { AddToCartButton } from '../../../features/add-to-cart/ui/add-to-cart-button';
import { FavoriteButton } from '../../../features/toggle-favorite/ui/favorite-button';
import { Button } from '../../../shared/ui/button/button';

import s from './catalog-grid.module.scss';

const PAGE_SIZE = 8;

interface CatalogGridProps {
	products: Product[];
	onReset: () => void;
}

/* Сетка товаров с кнопкой «Показать ещё» */
export const CatalogGrid: FC<CatalogGridProps> = ({ products, onReset }) => {
	const [visible, setVisible] = useState(PAGE_SIZE);
	const shown = products.slice(0, visible);
	const rest = Math.min(PAGE_SIZE, products.length - shown.length);

	if (products.length === 0) {
		return (
			<div className={s.empty}>
				<h2 className={s.empty__title}>Ничего не найдено</h2>
				<p className={s.empty__text}>
					Попробуйте изменить запрос или сбросить фильтры.
				</p>
				<Button onClick={onReset}>Сбросить фильтры</Button>
			</div>
		);
	}

	return (
		<>
			<ul className={s.grid}>
				{shown.map((product) => (
					<li key={product.id} className={s.grid__item}>
						<ProductCard
							product={product}
							favoriteSlot={<FavoriteButton productId={product.id} />}
							cartSlot={<AddToCartButton productId={product.id} />}
						/>
					</li>
				))}
			</ul>
			<div className={s.more}>
				<p className={s.more__text}>
					Показано {shown.length} из {products.length}
				</p>
				{rest > 0 && (
					<Button
						variant='secondary'
						size='l'
						onClick={() => setVisible((value) => value + PAGE_SIZE)}>
						{`Показать ещё ${rest}`}
					</Button>
				)}
			</div>
		</>
	);
};
