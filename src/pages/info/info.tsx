import { useParams } from 'react-router-dom';
import type { FC } from 'react';

import { INFO_PAGES, ROUTES } from '../../shared/config/site';
import { useShop } from '../../shared/lib/shop/shop-context';
import { pluralize } from '../../shared/lib/format';
import { Button } from '../../shared/ui/button/button';
import { StubPanel } from '../../shared/ui/stub-panel/stub-panel';

/* Страницы-заглушки для разделов, у которых нет дизайна */
export const Info: FC = () => {
	const { slug = '' } = useParams();
	const { cartCount } = useShop();
	const title = INFO_PAGES[slug];

	if (!title) {
		return (
			<StubPanel
				title='Страница не найдена'
				text='Такого раздела нет. Перейдите на главную или в каталог.'>
				<Button to={ROUTES.home}>На главную</Button>
				<Button to={ROUTES.catalog} variant='secondary'>
					В каталог
				</Button>
			</StubPanel>
		);
	}

	const text =
		slug === 'cart'
			? `В корзине ${cartCount} ${pluralize(cartCount, [
					'товар',
					'товара',
					'товаров',
			  ])}. Оформление заказа появится позже.`
			: 'Этот раздел пока в разработке. Страница появится позже, а сейчас можно вернуться к игрушкам.';

	return (
		<StubPanel title={title} text={text}>
			<Button to={ROUTES.catalog}>В каталог</Button>
			<Button to={ROUTES.home} variant='secondary'>
				На главную
			</Button>
		</StubPanel>
	);
};
