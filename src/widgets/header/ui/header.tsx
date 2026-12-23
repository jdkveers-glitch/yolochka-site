import clsx from 'clsx';
import { useEffect, useState } from 'react';
import type { FC } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';

import { SearchForm } from '../../../features/search-products/ui/search-form';
import { CATEGORIES } from '../../../entities/product/model/categories';
import { NAV_ITEMS, ROUTES, SITE } from '../../../shared/config/site';
import type { NavItem } from '../../../shared/config/site';
import { useBodyLock } from '../../../shared/lib/use-body-lock';
import { useShop } from '../../../shared/lib/shop/shop-context';
import { Chip } from '../../../shared/ui/chip/chip';
import { Container } from '../../../shared/ui/container/container';
import { Icon } from '../../../shared/ui/icon/icon';
import { Logo } from '../../../shared/ui/logo/logo';

import s from './header.module.scss';

export const Header: FC = () => {
	const { cartCount } = useShop();
	const { pathname, search } = useLocation();
	const [params] = useSearchParams();
	const [menuOpen, setMenuOpen] = useState(false);
	const [searchOpen, setSearchOpen] = useState(false);

	useBodyLock(menuOpen);

	/* При переходе на другую страницу закрываем меню и поиск */
	useEffect(() => {
		setMenuOpen(false);
		setSearchOpen(false);
	}, [pathname, search]);

	const isCatalog = pathname === ROUTES.catalog;
	const onlyNew = params.get('new') === '1';
	const category = params.get('category');

	const isActive = (item: NavItem): boolean => {
		if (item.to === ROUTES.catalog) return isCatalog && !onlyNew;
		if (item.to === `${ROUTES.catalog}?new=1`) return isCatalog && onlyNew;
		return pathname === item.to;
	};

	return (
		<header className={s.header}>
			<div className={s.header__strip}>
				<Container>
					<div className={s['header__strip-inner']}>
						<span>
							Фирменный магазин «Клинская игрушка» · {SITE.address} ·{' '}
							{SITE.hours.split(', ')[0]}
						</span>
						<a className={s.header__phone} href={SITE.phoneHref}>
							{SITE.phone}
						</a>
					</div>
				</Container>
			</div>

			<div className={s.header__main}>
				<Container>
					<div className={s.header__row}>
						<button
							className={clsx(s['header__icon-button'], s.header__burger)}
							type='button'
							aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
							aria-expanded={menuOpen}
							aria-controls='mobile-menu'
							onClick={() => setMenuOpen((value) => !value)}>
							<Icon name={menuOpen ? 'close' : 'burger'} size={22} />
						</button>

						<Logo />

						<nav className={s.header__nav} aria-label='Основное меню'>
							{NAV_ITEMS.map((item) => (
								<Link
									key={item.label}
									className={clsx(
										s['header__nav-link'],
										isActive(item) && s['header__nav-link_active']
									)}
									to={item.to}
									aria-current={isActive(item) ? 'page' : undefined}>
									{item.label}
								</Link>
							))}
						</nav>

						<SearchForm className={s.header__search} />

						<div className={s.header__actions}>
							<button
								className={clsx(
									s['header__icon-button'],
									s['header__search-toggle']
								)}
								type='button'
								aria-label='Поиск по каталогу'
								aria-expanded={searchOpen}
								onClick={() => setSearchOpen((value) => !value)}>
								<Icon name='search' size={20} />
							</button>
							<Link
								className={s.header__cart}
								to={ROUTES.info('cart')}
								aria-label={`Корзина, товаров: ${cartCount}`}>
								<Icon name='cart' size={24} />
								<span className={s['header__cart-label']}>Корзина</span>
								{cartCount > 0 && (
									<span className={s['header__cart-count']}>{cartCount}</span>
								)}
							</Link>
						</div>
					</div>
				</Container>
			</div>

			{searchOpen && (
				<div className={s['header__search-panel']}>
					<Container>
						<SearchForm
							placeholder='Найти игрушку, набор или подарок'
							onSearch={() => setSearchOpen(false)}
						/>
					</Container>
				</div>
			)}

			{menuOpen && (
				<nav
					className={s.header__menu}
					id='mobile-menu'
					aria-label='Мобильное меню'>
					<Container>
						<ul className={s['header__menu-list']}>
							{NAV_ITEMS.map((item) => (
								<li key={item.label}>
									<Link
										className={clsx(
											s['header__menu-link'],
											isActive(item) && s['header__menu-link_active']
										)}
										to={item.to}>
										{item.label}
									</Link>
								</li>
							))}
						</ul>
						<a className={s['header__menu-phone']} href={SITE.phoneHref}>
							{SITE.phone}
						</a>
					</Container>
				</nav>
			)}

			<div className={s.header__chips}>
				<ul className={s['header__chips-list']}>
					<li>
						<Chip
							to={ROUTES.catalog}
							active={isCatalog && !category && !onlyNew}>
							Все
						</Chip>
					</li>
					{CATEGORIES.map((item) => (
						<li key={item.id}>
							<Chip
								to={`${ROUTES.catalog}?category=${item.id}`}
								active={isCatalog && category === item.id}>
								{item.shortName}
							</Chip>
						</li>
					))}
				</ul>
			</div>
		</header>
	);
};
