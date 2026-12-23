import clsx from 'clsx';
import type { FC, ReactNode } from 'react';

import s from './container.module.scss';

interface ContainerProps {
	children: ReactNode;
	className?: string;
}

export const Container: FC<ContainerProps> = ({ children, className }) => (
	<div className={clsx(s.container, className)}>{children}</div>
);
