import type { FC } from 'react';

import { ROUTES } from '../../../shared/config/site';
import { Button } from '../../../shared/ui/button/button';
import { Container } from '../../../shared/ui/container/container';
import { ToyArt } from '../../../shared/ui/toy-art/toy-art';

import s from './hero.module.scss';

export const Hero: FC = () => (
	<section className={s.hero} aria-labelledby='hero-title'>
		<Container>
			<div className={s.hero__inner}>
				<div className={s.hero__text}>
					<p className={s.hero__badge}>Фабрика в Клину · с 1887 года</p>
					<h1 className={s.hero__title} id='hero-title'>
						Стеклянные ёлочные игрушки из Клина
					</h1>
					<p className={s.hero__lead}>
						Мастера расписывают каждую игрушку вручную. Выберите украшения для
						своей ёлки в каталоге.
					</p>
					<div className={s.hero__actions}>
						<Button to={ROUTES.catalog} size='l'>
							Выбрать игрушки
						</Button>
						<Button to='/#where' size='l' variant='secondary'>
							Где купить
						</Button>
					</div>
					<p className={s.hero__note}>
						Ручная роспись · Стекло · Доставка по России
					</p>
				</div>

				<div className={s.hero__art}>
					<ToyArt
						className={s.hero__ball}
						kind='ball'
						color='red'
						pattern='stripes'
						label='Расписной стеклянный ёлочный шар'
					/>
					<ToyArt
						className={s.hero__small}
						kind='ball'
						color='green'
						pattern='dots'
					/>
					<ToyArt className={s.hero__star} kind='topper' color='gold' />
				</div>
			</div>
		</Container>
	</section>
);
