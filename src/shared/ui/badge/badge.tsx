import clsx from 'clsx';
import type { FC, ReactNode } from 'react';

import s from './badge.module.scss';

interface BadgeProps {
	children: ReactNode;
	tone?: 'accent' | 'sale';
	className?: string;
}

export const Badge: FC<BadgeProps> = ({
	children,
	tone = 'accent',
	className,
}) => (
	<span className={clsx(s.badge, s[`badge_${tone}`], className)}>
		{children}
	</span>
);
