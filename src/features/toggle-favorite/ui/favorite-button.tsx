import clsx from 'clsx';
import type { FC } from 'react';

import { useShop } from '../../../shared/lib/shop/shop-context';
import { Icon } from '../../../shared/ui/icon/icon';

import s from './favorite-button.module.scss';

export const FavoriteButton: FC<{ productId: string }> = ({ productId }) => {
	const { isFavorite, toggleFavorite } = useShop();
	const active = isFavorite(productId);

	return (
		<button
			className={clsx(s.favorite, active && s.favorite_active)}
			type='button'
			aria-pressed={active}
			aria-label={active ? 'Убрать из избранного' : 'Добавить в избранное'}
			onClick={() => toggleFavorite(productId)}>
			<Icon name='heart' size={18} />
		</button>
	);
};
