import type { FC } from 'react';

import { getFeatured } from '../../../entities/product/model/selectors';
import { ProductCard } from '../../../entities/product/ui/product-card/product-card';
import { AddToCartButton } from '../../../features/add-to-cart/ui/add-to-cart-button';
import { FavoriteButton } from '../../../features/toggle-favorite/ui/favorite-button';
import { ROUTES } from '../../../shared/config/site';
import { Container } from '../../../shared/ui/container/container';
import { SectionHead } from '../../../shared/ui/section-head/section-head';

import s from './featured-products.module.scss';

export const FeaturedProducts: FC = () => (
	<section className={s.featured} aria-label='Новинки и хиты'>
		<Container>
			<SectionHead
				title='Новинки и хиты'
				linkLabel='Смотреть все'
				linkTo={ROUTES.catalog}
			/>
			<ul className={s.featured__list}>
				{getFeatured().map((product) => (
					<li key={product.id} className={s.featured__item}>
						<ProductCard
							product={product}
							favoriteSlot={<FavoriteButton productId={product.id} />}
							cartSlot={<AddToCartButton productId={product.id} />}
						/>
					</li>
				))}
			</ul>
		</Container>
	</section>
);
