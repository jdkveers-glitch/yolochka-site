import clsx from 'clsx';
import type { FC } from 'react';

import { Icon } from '../icon/icon';

import s from './select.module.scss';

export interface SelectOption {
	value: string;
	label: string;
}

interface SelectProps {
	label: string;
	value: string;
	options: SelectOption[];
	onChange: (value: string) => void;
	/* Первый пункт «без выбора»; если не задан, пустого пункта нет */
	emptyLabel?: string;
	className?: string;
}

export const Select: FC<SelectProps> = ({
	label,
	value,
	options,
	onChange,
	emptyLabel,
	className,
}) => (
	<div className={clsx(s.select, className)}>
		<select
			className={s.select__control}
			aria-label={label}
			value={value}
			onChange={(event) => onChange(event.target.value)}>
			{emptyLabel && <option value=''>{emptyLabel}</option>}
			{options.map((option) => (
				<option key={option.value} value={option.value}>
					{option.label}
				</option>
			))}
		</select>
		<Icon name='chevron-down' size={16} className={s.select__icon} />
	</div>
);
