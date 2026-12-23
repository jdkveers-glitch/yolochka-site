import type { FC } from 'react';

import { Icon } from '../icon/icon';

import s from './checkbox.module.scss';

interface CheckboxProps {
	label: string;
	checked: boolean;
	onChange: (checked: boolean) => void;
}

export const Checkbox: FC<CheckboxProps> = ({ label, checked, onChange }) => (
	<label className={s.checkbox}>
		<input
			className={s.checkbox__input}
			type='checkbox'
			checked={checked}
			onChange={(event) => onChange(event.target.checked)}
		/>
		<span className={s.checkbox__box}>
			<Icon name='check' size={14} />
		</span>
		<span className={s.checkbox__label}>{label}</span>
	</label>
);
