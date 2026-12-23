import clsx from 'clsx';
import { Link } from 'react-router-dom';
import type { FC, ReactNode } from 'react';

import s from './chip.module.scss';

interface ChipProps {
	children: ReactNode;
	active?: boolean;
	to?: string;
	onClick?: () => void;
}

export const Chip: FC<ChipProps> = ({ children, active, to, onClick }) => {
	const classes = clsx(s.chip, active && s.chip_active);

	if (to) {
		return (
			<Link
				className={classes}
				to={to}
				aria-current={active ? 'true' : undefined}>
				{children}
			</Link>
		);
	}

	return (
		<button
			className={classes}
			type='button'
			aria-pressed={Boolean(active)}
			onClick={onClick}>
			{children}
		</button>
	);
};
