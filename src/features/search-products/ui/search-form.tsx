import clsx from 'clsx';
import { useEffect, useState } from 'react';
import type { FC, FormEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { ROUTES } from '../../../shared/config/site';
import { Icon } from '../../../shared/ui/icon/icon';

import s from './search-form.module.scss';

interface SearchFormProps {
	className?: string;
	placeholder?: string;
	onSearch?: () => void;
}

export const SearchForm: FC<SearchFormProps> = ({
	className,
	placeholder = 'Поиск по каталогу',
	onSearch,
}) => {
	const navigate = useNavigate();
	const [params] = useSearchParams();
	const current = params.get('q') ?? '';
	const [value, setValue] = useState(current);

	useEffect(() => setValue(current), [current]);

	const handleSubmit = (event: FormEvent) => {
		event.preventDefault();
		const query = value.trim();
		navigate({
			pathname: ROUTES.catalog,
			search: query ? `?q=${encodeURIComponent(query)}` : '',
		});
		onSearch?.();
	};

	return (
		<form
			className={clsx(s.search, className)}
			role='search'
			onSubmit={handleSubmit}>
			<input
				className={s.search__input}
				type='search'
				value={value}
				placeholder={placeholder}
				aria-label='Поиск по каталогу'
				onChange={(event) => setValue(event.target.value)}
			/>
			<button className={s.search__button} type='submit' aria-label='Найти'>
				<Icon name='search' size={18} />
			</button>
		</form>
	);
};
