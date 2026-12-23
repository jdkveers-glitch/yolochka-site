import type { FC, ReactNode } from 'react';

import { Container } from '../container/container';

import s from './stub-panel.module.scss';

interface StubPanelProps {
	title: string;
	text: string;
	children?: ReactNode;
}

/* Общая страница-заглушка для разделов без дизайна */
export const StubPanel: FC<StubPanelProps> = ({ title, text, children }) => (
	<Container>
		<section className={s.stub}>
			<p className={s.stub__badge}>Раздел в разработке</p>
			<h1 className={s.stub__title}>{title}</h1>
			<p className={s.stub__text}>{text}</p>
			{children && <div className={s.stub__actions}>{children}</div>}
		</section>
	</Container>
);
