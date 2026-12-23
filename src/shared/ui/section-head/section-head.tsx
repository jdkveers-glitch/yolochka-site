import { Link } from 'react-router-dom';
import type { FC } from 'react';

import s from './section-head.module.scss';

interface SectionHeadProps {
	title: string;
	linkLabel?: string;
	linkTo?: string;
}

export const SectionHead: FC<SectionHeadProps> = ({
	title,
	linkLabel,
	linkTo,
}) => (
	<div className={s.head}>
		<h2 className={s.head__title}>{title}</h2>
		{linkLabel && linkTo && (
			<Link className={s.head__link} to={linkTo}>
				{linkLabel}
			</Link>
		)}
	</div>
);
