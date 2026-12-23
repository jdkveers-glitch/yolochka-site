import clsx from 'clsx';
import { Link } from 'react-router-dom';
import type { FC } from 'react';

import { ToyArt } from '../../../../shared/ui/toy-art/toy-art';
import type { ArtColor, ArtKind } from '../../../../shared/ui/toy-art/toy-art';

import s from './category-tile.module.scss';

interface CategoryTileProps {
	name: string;
	note: string;
	to: string;
	art: { kind: ArtKind; color: ArtColor };
	active?: boolean;
	className?: string;
}

export const CategoryTile: FC<CategoryTileProps> = ({
	name,
	note,
	to,
	art,
	active,
	className,
}) => (
	<Link
		className={clsx(s.tile, active && s.tile_active, className)}
		to={to}
		aria-current={active ? 'true' : undefined}>
		<span className={s.tile__icon}>
			<ToyArt className={s.tile__art} kind={art.kind} color={art.color} />
		</span>
		<span className={s.tile__name}>{name}</span>
		<span className={s.tile__note}>{note}</span>
	</Link>
);
