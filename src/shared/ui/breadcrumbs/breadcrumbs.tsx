import { Link } from 'react-router-dom';
import type { FC } from 'react';

import s from './breadcrumbs.module.scss';

export interface Crumb {
	label: string;
	to?: string;
}

export const Breadcrumbs: FC<{ items: Crumb[] }> = ({ items }) => (
	<nav className={s.breadcrumbs} aria-label='Хлебные крошки'>
		<ol className={s.breadcrumbs__list}>
			{items.map((item, index) => (
				<li key={item.label} className={s.breadcrumbs__item}>
					{item.to && index < items.length - 1 ? (
						<Link className={s.breadcrumbs__link} to={item.to}>
							{item.label}
						</Link>
					) : (
						<span aria-current='page'>{item.label}</span>
					)}
				</li>
			))}
		</ol>
	</nav>
);
