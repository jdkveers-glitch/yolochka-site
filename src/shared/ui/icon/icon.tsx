import type { FC } from 'react';

import { ReactComponent as BurgerIcon } from '../../assets/icons/burger.svg';
import { ReactComponent as CartIcon } from '../../assets/icons/cart.svg';
import { ReactComponent as CheckIcon } from '../../assets/icons/check.svg';
import { ReactComponent as ChevronDownIcon } from '../../assets/icons/chevron-down.svg';
import { ReactComponent as CloseIcon } from '../../assets/icons/close.svg';
import { ReactComponent as FiltersIcon } from '../../assets/icons/filters.svg';
import { ReactComponent as HeartIcon } from '../../assets/icons/heart.svg';
import { ReactComponent as SearchIcon } from '../../assets/icons/search.svg';

const ICONS = {
	burger: BurgerIcon,
	cart: CartIcon,
	check: CheckIcon,
	'chevron-down': ChevronDownIcon,
	close: CloseIcon,
	filters: FiltersIcon,
	heart: HeartIcon,
	search: SearchIcon,
};

export type IconName = keyof typeof ICONS;

interface IconProps {
	name: IconName;
	size?: number;
	className?: string;
}

/* Иконки наследуют цвет текста (currentColor) */
export const Icon: FC<IconProps> = ({ name, size = 20, className }) => {
	const Component = ICONS[name];
	return (
		<Component
			width={size}
			height={size}
			className={className}
			aria-hidden='true'
			focusable='false'
		/>
	);
};
