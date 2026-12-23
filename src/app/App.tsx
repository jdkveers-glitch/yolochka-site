import { HashRouter, Route, Routes } from 'react-router-dom';
import type { FC } from 'react';

import { Catalog } from '../pages/catalog/catalog';
import { Info } from '../pages/info/info';
import { Main } from '../pages/main/main';
import { NotFound } from '../pages/not-found/not-found';
import { Product } from '../pages/product/product';
import { ShopProvider } from '../shared/lib/shop/shop-context';
import { Footer } from '../widgets/footer/ui/footer';
import { Header } from '../widgets/header/ui/header';

import s from './app.module.scss';
import { ScrollManager } from './scroll-manager';

/* HashRouter: адреса вида /#/catalog работают и в папке dist, и на GitHub Pages */
export const App: FC = () => (
	<HashRouter>
		<ShopProvider>
			<ScrollManager />
			<div className={s.page}>
				<Header />
				<main className={s.page__main}>
					<Routes>
						<Route path='/' element={<Main />} />
						<Route path='/catalog' element={<Catalog />} />
						<Route path='/product/:id' element={<Product />} />
						<Route path='/info/:slug' element={<Info />} />
						<Route path='*' element={<NotFound />} />
					</Routes>
				</main>
				<Footer />
			</div>
		</ShopProvider>
	</HashRouter>
);
