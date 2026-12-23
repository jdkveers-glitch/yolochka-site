import type { FC } from 'react';

import { useShop } from '../../../shared/lib/shop/shop-context';
import { Button } from '../../../shared/ui/button/button';

interface AddToCartButtonProps {
	productId: string;
	size?: 's' | 'm' | 'l';
}

export const AddToCartButton: FC<AddToCartButtonProps> = ({
	productId,
	size = 's',
}) => {
	const { addToCart, getQuantity } = useShop();
	const quantity = getQuantity(productId);

	return (
		<Button
			size={size}
			variant={quantity > 0 ? 'ghost' : 'primary'}
			onClick={() => addToCart(productId)}>
			{quantity > 0 ? `В корзине: ${quantity}` : 'В корзину'}
		</Button>
	);
};
