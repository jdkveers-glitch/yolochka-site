import { Link } from 'react-router-dom';
import type { FC } from 'react';

import { FOOTER_COLUMNS, ROUTES, SITE } from '../../../shared/config/site';
import { Container } from '../../../shared/ui/container/container';
import { Logo } from '../../../shared/ui/logo/logo';

import s from './footer.module.scss';

export const Footer: FC = () => (
	<footer className={s.footer}>
		<Container>
			<div className={s.footer__top}>
				<div className={s.footer__brand}>
					<Logo inverse />
					<p className={s.footer__about}>
						Фабрика ёлочных игрушек в Клину. Стеклянные игрушки ручной работы с{' '}
						{SITE.founded} года.
					</p>
					<a className={s.footer__phone} href={SITE.phoneHref}>
						{SITE.phone}
					</a>
				</div>
				<div className={s.footer__columns}>
					{FOOTER_COLUMNS.map((column) => (
						<nav
							key={column.title}
							className={s.footer__column}
							aria-label={column.title}>
							<h2 className={s.footer__title}>{column.title}</h2>
							<ul className={s.footer__list}>
								{column.links.map(([label, slug]) => (
									<li key={slug}>
										<Link className={s.footer__link} to={ROUTES.info(slug)}>
											{label}
										</Link>
									</li>
								))}
							</ul>
						</nav>
					))}
				</div>
			</div>
			<p className={s.footer__copy}>
				© {SITE.founded}-2026 Фабрика ёлочных игрушек «{SITE.name}»
			</p>
		</Container>
	</footer>
);
