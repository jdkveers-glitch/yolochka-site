import type { FC } from 'react';

import { Container } from '../../../shared/ui/container/container';

import s from './order-steps.module.scss';

const STEPS = [
	{
		title: 'Выберите игрушки',
		text: 'Откройте каталог и запишите артикулы понравившихся игрушек.',
	},
	{
		title: 'Свяжитесь с нами',
		text: 'Позвоните, напишите на sales@yolochka.ru или приезжайте в магазин.',
	},
	{
		title: 'Получите заказ',
		text: 'Заберите в магазине в Клину, у партнёра или закажите доставку.',
	},
];

export const OrderSteps: FC = () => (
	<section className={s.steps} aria-labelledby='steps-title'>
		<Container>
			<h2 className={s.steps__title} id='steps-title'>
				Как заказать
			</h2>
			<ol className={s.steps__list}>
				{STEPS.map((step, index) => (
					<li key={step.title} className={s.steps__item}>
						<span className={s.steps__number}>{index + 1}</span>
						<div className={s.steps__body}>
							<h3 className={s.steps__name}>{step.title}</h3>
							<p className={s.steps__text}>{step.text}</p>
						</div>
					</li>
				))}
			</ol>
		</Container>
	</section>
);
