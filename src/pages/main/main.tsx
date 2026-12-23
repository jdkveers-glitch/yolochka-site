import type { FC } from 'react';

import { AboutFactory } from '../../widgets/about-factory/ui/about-factory';
import { CategoriesSection } from '../../widgets/categories/ui/categories-section';
import { FeaturedProducts } from '../../widgets/featured-products/ui/featured-products';
import { Hero } from '../../widgets/hero/ui/hero';
import { OrderSteps } from '../../widgets/order-steps/ui/order-steps';
import { StoreAndCorporate } from '../../widgets/store-and-corporate/ui/store-and-corporate';

export const Main: FC = () => (
	<>
		<Hero />
		<CategoriesSection withHead />
		<FeaturedProducts />
		<OrderSteps />
		<AboutFactory />
		<StoreAndCorporate />
	</>
);
