import type { FC } from 'react';

import { ROUTES } from '../../../shared/config/site';
import { Button } from '../../../shared/ui/button/button';
import { Container } from '../../../shared/ui/container/container';
import { ToyArt } from '../../../shared/ui/toy-art/toy-art';

import s from './about-factory.module.scss';

const FACTS = [
	'Ручная роспись и стеклодувное ремесло',
	'Дипломы российских и международных выставок',
	'Музей «Клинское подворье»',
];

export const AboutFactory: FC = () => (
	<section className={s.about} id='about' aria-labelledby='about-title'>
		<Container>
			<div className={s.about__inner}>
				<div className={s.about__art}>
					<ToyArt
						className={s.about__ball_one}
						kind='ball'
						color='red'
						pattern='stripes'
					/>
					<ToyArt
						className={s.about__ball_two}
						kind='ball'
						color='green'
						pattern='dots'
					/>
					<ToyArt className={s.about__ball_three} kind='ball' color='gold' />
				</div>
				<div className={s.about__text}>
					<h2 className={s.about__title} id='about-title'>
						Фабрика, где игрушки расписывают вручную
					</h2>
					<p className={s.about__lead}>
						«Ёлочка» - старейшее российское предприятие по производству
						стеклянных ёлочных игрушек. Работает в Клину с 1887 года.
					</p>
					<ul className={s.about__list}>
						{FACTS.map((fact) => (
							<li key={fact} className={s.about__item}>
								{fact}
							</li>
						))}
					</ul>
					<Button
						className={s.about__button}
						to={ROUTES.info('history')}
						variant='ghost'>
						О фабрике
					</Button>
				</div>
			</div>
		</Container>
	</section>
);
