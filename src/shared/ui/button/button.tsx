import clsx from 'clsx';
import { Link } from 'react-router-dom';
import type { FC, MouseEvent, ReactNode } from 'react';

import s from './button.module.scss';

interface ButtonProps {
	children: ReactNode;
	variant?: 'primary' | 'secondary' | 'ghost';
	size?: 's' | 'm' | 'l';
	full?: boolean;
	/* Если задан адрес, кнопка рисуется как ссылка */
	to?: string;
	type?: 'button' | 'submit' | 'reset';
	disabled?: boolean;
	className?: string;
	onClick?: (event: MouseEvent<HTMLElement>) => void;
	'aria-label'?: string;
	'aria-pressed'?: boolean;
	'aria-expanded'?: boolean;
}

export const Button: FC<ButtonProps> = ({
	children,
	variant = 'primary',
	size = 'm',
	full = false,
	to,
	type = 'button',
	className,
	...rest
}) => {
	const classes = clsx(
		s.button,
		s[`button_${variant}`],
		s[`button_${size}`],
		full && s.button_full,
		className
	);

	if (to) {
		return (
			<Link className={classes} to={to} onClick={rest.onClick}>
				{children}
			</Link>
		);
	}

	return (
		<button className={classes} type={type} {...rest}>
			{children}
		</button>
	);
};
