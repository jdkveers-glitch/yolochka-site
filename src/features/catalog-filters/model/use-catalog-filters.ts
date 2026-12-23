import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

import type { Product } from '../../../entities/product/model/types';

import { applyFilters, parseFilters, serializeFilters } from './filters';
import type { CatalogFilters } from './filters';

interface UseCatalogFilters {
	filters: CatalogFilters;
	products: Product[];
	update: (patch: Partial<CatalogFilters>) => void;
	reset: () => void;
}

export const useCatalogFilters = (): UseCatalogFilters => {
	const [params, setParams] = useSearchParams();

	const filters = useMemo(() => parseFilters(params), [params]);
	const products = useMemo(() => applyFilters(filters), [filters]);

	const update = useCallback(
		(patch: Partial<CatalogFilters>) =>
			setParams(serializeFilters({ ...filters, ...patch })),
		[filters, setParams]
	);

	const reset = useCallback(() => setParams({}), [setParams]);

	return { filters, products, update, reset };
};
