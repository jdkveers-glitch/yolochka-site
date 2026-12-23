import { useEffect } from 'react';

/* Блокирует прокрутку страницы, пока открыто окно или меню */
export const useBodyLock = (locked: boolean): void => {
	useEffect(() => {
		if (!locked) return undefined;
		const previous = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		return () => {
			document.body.style.overflow = previous;
		};
	}, [locked]);
};
