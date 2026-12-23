import { Link } from 'react-router-dom';
import type { FC, ReactNode } from 'react';

import { ROUTES } from '../../../../shared/config/site';
import { formatPrice } from '../../../../shared/lib/format';
import { Badge } from '../../../../shared/ui/badge/badge';
import { ToyArt } from '../../../../shared/ui/toy-art/toy-art';
import { getCategory } from '../../model/categories';
import { getDiscount } from '../../model/selectors';
import type { Product } from '../../model/types';

import s from './product-card.module.scss';

interface ProductCardProps {
	product: Product;
	/* Кнопки действий передаются сверху (слой features) */
	favoriteSlot?: ReactNode;
	cartSlot?: ReactNode;
}

export const ProductCard: FC<ProductCardProps> = ({
	product,
	favoriteSlot,
	cartSlot,
}) => {
	const discount = getDiscount(product);
	const to = ROUTES.product(product.id);

	return (
		<article className={s.card}>
			<div className={s.card__media}>
				<Link
					className={s['card__image-link']}
					to={to}
					tabIndex={-1}
					aria-hidden='true'>
					<ToyArt
						className={s.card__art}
						kind={product.art.kind}
						color={product.art.color}
						pattern={product.art.pattern}
					/>
				</Link>
				{discount > 0 && (
					<Badge className={s.card__badge} tone='sale'>
						{`-${discount}%`}
					</Badge>
				)}
				{discount === 0 && product.isNew && (
					<Badge className={s.card__badge}>Новинка</Badge>
				)}
				{discount === 0 && !product.isNew && product.isHit && (
					<Badge className={s.card__badge}>Хит</Badge>
				)}
				{favoriteSlot && <div className={s.card__favorite}>{favoriteSlot}</div>}
			</div>
			<div className={s.card__info}>
				<p className={s.card__category}>
					{getCategory(product.categoryId).name}
				</p>
				<h3 className={s.card__title}>
					<Link className={s['card__title-link']} to={to}>
						{product.name}
					</Link>
				</h3>
				<p className={s.card__details}>{product.details}</p>
				<div className={s.card__bottom}>
					<p className={s.card__price}>
						{product.oldPrice && (
							<span className={s['card__old-price']}>
								{formatPrice(product.oldPrice)}
							</span>
						)}
						<span className={s['card__price-value']}>
							{formatPrice(product.price)}
						</span>
					</p>
					{cartSlot && <div className={s.card__cart}>{cartSlot}</div>}
				</div>
			</div>
		</article>
	);
};
