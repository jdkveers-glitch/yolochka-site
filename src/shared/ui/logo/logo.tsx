import clsx from 'clsx';
import { Link } from 'react-router-dom';
import type { FC } from 'react';

import { ROUTES, SITE } from '../../config/site';

import s from './logo.module.scss';

interface LogoProps {
	/* Светлый вариант для тёмного фона (подвал) */
	inverse?: boolean;
}

export const Logo: FC<LogoProps> = ({ inverse }) => (
	<Link
		className={clsx(s.logo, inverse && s.logo_inverse)}
		to={ROUTES.home}
		aria-label={`${SITE.name} - на главную`}>
		<span className={s.logo__mark}>Ё</span>
		<span className={s.logo__name}>{SITE.name}</span>
	</Link>
);
