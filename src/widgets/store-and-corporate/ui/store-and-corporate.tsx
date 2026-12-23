import type { FC } from 'react';

import { ROUTES, SITE } from '../../../shared/config/site';
import { Button } from '../../../shared/ui/button/button';
import { Container } from '../../../shared/ui/container/container';

import s from './store-and-corporate.module.scss';

export const StoreAndCorporate: FC = () => (
	<section className={s.blocks} aria-label='Где купить и для компаний'>
		<Container>
			<div className={s.blocks__grid}>
				<article className={s.blocks__card} id='where'>
					<p className={s.blocks__tag}>Где купить</p>
					<h2 className={s.blocks__title}>Фирменный магазин в Клину</h2>
					<p className={s.blocks__text}>
						Ул. Староямская, 4. Ежедневно 9:00-18:00, понедельник - выходной.
						Телефон {SITE.phone}.
					</p>
					<Button
						className={s.blocks__button}
						to={ROUTES.info('stores')}
						variant='secondary'>
						Все точки продаж
					</Button>
				</article>
				<article
					className={`${s.blocks__card} ${s.blocks__card_soft}`}
					id='corporate'>
					<p className={s.blocks__tag}>Для компаний</p>
					<h2 className={s.blocks__title}>Ёлочные шары с вашим логотипом</h2>
					<p className={s.blocks__text}>
						Тампопечать, ручная разрисовка или деколь. Условия, тираж и сроки
						уточняйте у менеджера.
					</p>
					<Button className={s.blocks__button} to={ROUTES.info('corporate')}>
						Корпоративные заказы
					</Button>
				</article>
			</div>
		</Container>
	</section>
);
