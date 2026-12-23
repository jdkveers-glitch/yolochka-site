import { Link, useParams } from 'react-router-dom';
import type { FC } from 'react';

import { getCategory } from '../../entities/product/model/categories';
import {
	getDiscount,
	getProduct,
} from '../../entities/product/model/selectors';
import {
	COLOR_LABELS,
	MATERIAL_LABELS,
} from '../../entities/product/model/types';
import { AddToCartButton } from '../../features/add-to-cart/ui/add-to-cart-button';
import { FavoriteButton } from '../../features/toggle-favorite/ui/favorite-button';
import { ROUTES } from '../../shared/config/site';
import { formatPrice } from '../../shared/lib/format';
import { Badge } from '../../shared/ui/badge/badge';
import { Breadcrumbs } from '../../shared/ui/breadcrumbs/breadcrumbs';
import { Button } from '../../shared/ui/button/button';
import { Container } from '../../shared/ui/container/container';
import { StubPanel } from '../../shared/ui/stub-panel/stub-panel';
import { ToyArt } from '../../shared/ui/toy-art/toy-art';

import s from './product.module.scss';

/* Заглушка страницы товара: основные данные карточки без отдельного дизайна */
export const Product: FC = () => {
	const { id } = useParams();
	const product = getProduct(id);

	if (!product) {
		return (
			<StubPanel
				title='Товар не найден'
				text='Возможно, ссылка устарела. Вернитесь в каталог и выберите игрушку заново.'>
				<Button to={ROUTES.catalog}>В каталог</Button>
			</StubPanel>
		);
	}

	const category = getCategory(product.categoryId);
	const discount = getDiscount(product);
	const facts: [string, string][] = [
		['Категория', category.name],
		['Материал', MATERIAL_LABELS[product.material]],
		['Цвет', COLOR_LABELS[product.art.color]],
		['Размер', product.details.split(' · ')[0]],
		['Артикул', product.article],
	];

	return (
		<Container>
			<div className={s.product}>
				<Breadcrumbs
					items={[
						{ label: 'Главная', to: ROUTES.home },
						{ label: 'Каталог', to: ROUTES.catalog },
						{
							label: category.name,
							to: `${ROUTES.catalog}?category=${category.id}`,
						},
						{ label: product.name },
					]}
				/>
				<div className={s.product__layout}>
					<div className={s.product__media}>
						<ToyArt
							className={s.product__art}
							kind={product.art.kind}
							color={product.art.color}
							pattern={product.art.pattern}
							label={product.name}
						/>
						{discount > 0 && (
							<Badge
								className={s.product__badge}
								tone='sale'>{`-${discount}%`}</Badge>
						)}
					</div>
					<div className={s.product__info}>
						<p className={s.product__category}>{category.name}</p>
						<h1 className={s.product__title}>{product.name}</h1>
						<p className={s.product__price}>
							{product.oldPrice && (
								<span className={s.product__old}>
									{formatPrice(product.oldPrice)}
								</span>
							)}
							{formatPrice(product.price)}
						</p>
						<dl className={s.product__facts}>
							{facts.map(([name, value]) => (
								<div key={name} className={s.product__fact}>
									<dt className={s['product__fact-name']}>{name}</dt>
									<dd className={s['product__fact-value']}>{value}</dd>
								</div>
							))}
						</dl>
						<div className={s.product__actions}>
							<AddToCartButton productId={product.id} size='l' />
							<FavoriteButton productId={product.id} />
						</div>
						<p className={s.product__note}>
							Подробное описание и фотографии игрушки появятся позже.{' '}
							<Link className={s.product__link} to={ROUTES.catalog}>
								Вернуться в каталог
							</Link>
						</p>
					</div>
				</div>
			</div>
		</Container>
	);
};
