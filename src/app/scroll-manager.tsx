import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/* При смене страницы возвращает наверх, а для адресов вида /#where прокручивает к блоку */
export const ScrollManager = (): null => {
	const { pathname, hash } = useLocation();

	useEffect(() => {
		if (hash) {
			const target = document.getElementById(hash.slice(1));
			if (target) {
				target.scrollIntoView({ behavior: 'smooth', block: 'start' });
				return;
			}
		}
		window.scrollTo({ top: 0, behavior: 'auto' });
	}, [pathname, hash]);

	return null;
};
