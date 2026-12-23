import { useId } from 'react';
import type { FC } from 'react';

export type ArtKind =
	| 'ball'
	| 'topper'
	| 'bell'
	| 'icicle'
	| 'garland'
	| 'beads'
	| 'set'
	| 'clock';
export type ArtColor = 'red' | 'blue' | 'gold' | 'silver' | 'green' | 'white';
export type ArtPattern = 'plain' | 'stripes' | 'dots';

interface ToyArtProps {
	kind: ArtKind;
	color: ArtColor;
	pattern?: ArtPattern;
	/* Описание для скринридера; если не задано, иллюстрация декоративная */
	label?: string;
	className?: string;
}

/* [основной цвет, тень] */
const COLORS: Record<ArtColor, [string, string]> = {
	red: ['#c4474a', '#8f2a2d'],
	blue: ['#4a6b9c', '#2f486e'],
	gold: ['#d4ae55', '#a98532'],
	silver: ['#b6bfc3', '#869197'],
	green: ['#2f6b52', '#1f4a38'],
	white: ['#f7f2e8', '#d4caba'],
};

const CAP = '#b89445';
const STRING = '#8a7d6a';
const CREAM = '#f7f2e8';

const starPoints = (cx: number, cy: number, outer: number, inner: number) =>
	Array.from({ length: 10 }, (_, i) => {
		const radius = i % 2 === 0 ? outer : inner;
		const angle = -Math.PI / 2 + (i * Math.PI) / 5;
		return `${(cx + radius * Math.cos(angle)).toFixed(1)},${(
			cy +
			radius * Math.sin(angle)
		).toFixed(1)}`;
	}).join(' ');

const curvePoints = (count: number) =>
	Array.from({ length: count }, (_, i) => {
		const t = i / (count - 1);
		const x = (1 - t) ** 2 * 10 + 2 * (1 - t) * t * 100 + t ** 2 * 190;
		const y = (1 - t) ** 2 * 50 + 2 * (1 - t) * t * 150 + t ** 2 * 50;
		return { x, y, id: i };
	});

const ringPoints = (count: number) =>
	Array.from({ length: count }, (_, i) => {
		const angle = (i / count) * Math.PI * 2;
		return {
			x: 100 + 58 * Math.cos(angle),
			y: 112 + 66 * Math.sin(angle),
			id: i,
		};
	});

/* Шар: подвес, колпачок, корпус с узором и бликом */
const Ball: FC<{ fill: string; pattern: ArtPattern }> = ({ fill, pattern }) => (
	<>
		<line x1='100' y1='6' x2='100' y2='34' stroke={STRING} strokeWidth='2' />
		<rect x='88' y='32' width='24' height='18' rx='4' fill={CAP} />
		<circle cx='100' cy='118' r='66' fill={fill} />
		{pattern === 'stripes' && (
			<>
				<path
					d='M38 104 Q100 138 162 104'
					fill='none'
					stroke='#fff'
					strokeOpacity='0.6'
					strokeWidth='8'
				/>
				<path
					d='M36 134 Q100 170 164 134'
					fill='none'
					stroke='#fff'
					strokeOpacity='0.6'
					strokeWidth='8'
				/>
			</>
		)}
		{pattern === 'dots' &&
			[
				[70, 100],
				[100, 92],
				[130, 100],
				[56, 128],
				[86, 126],
				[114, 126],
				[144, 128],
				[72, 154],
				[100, 160],
				[128, 154],
			].map(([x, y]) => (
				<circle
					key={`${x}-${y}`}
					cx={x}
					cy={y}
					r='5'
					fill='#fff'
					fillOpacity='0.65'
				/>
			))}
		<ellipse
			cx='74'
			cy='90'
			rx='13'
			ry='26'
			transform='rotate(28 74 90)'
			fill='#fff'
			fillOpacity='0.3'
		/>
	</>
);

export const ToyArt: FC<ToyArtProps> = ({
	kind,
	color,
	pattern = 'plain',
	label,
	className,
}) => {
	const uid = useId().replace(/:/g, '');
	const [base, shade] = COLORS[color];
	const gradient = `url(#grad-${uid})`;
	const beadColors = [base, CAP, CREAM, shade];

	return (
		<svg
			className={className}
			viewBox='0 0 200 200'
			role={label ? 'img' : undefined}
			aria-label={label}
			aria-hidden={label ? undefined : 'true'}
			focusable='false'>
			<defs>
				<radialGradient id={`grad-${uid}`} cx='0.35' cy='0.3' r='0.85'>
					<stop offset='0' stopColor={base} />
					<stop offset='1' stopColor={shade} />
				</radialGradient>
			</defs>

			{kind === 'ball' && <Ball fill={gradient} pattern={pattern} />}

			{kind === 'topper' && (
				<>
					<polygon points={starPoints(100, 78, 68, 30)} fill={gradient} />
					<rect x='86' y='136' width='28' height='12' rx='3' fill={CAP} />
					<path d='M82 190 L89 148 L111 148 L118 190 Z' fill={CAP} />
					<ellipse
						cx='84'
						cy='62'
						rx='5'
						ry='14'
						transform='rotate(-30 84 62)'
						fill='#fff'
						fillOpacity='0.35'
					/>
				</>
			)}

			{kind === 'bell' && (
				<>
					<line
						x1='100'
						y1='4'
						x2='100'
						y2='30'
						stroke={STRING}
						strokeWidth='2'
					/>
					<circle cx='100' cy='36' r='8' fill={CAP} />
					<path
						d='M100 44 C66 44 58 84 54 124 L40 160 Q36 172 50 172 L150 172 Q164 172 160 160 L146 124 C142 84 134 44 100 44 Z'
						fill={gradient}
					/>
					<path
						d='M50 148 H150'
						stroke='#fff'
						strokeOpacity='0.55'
						strokeWidth='7'
					/>
					<circle cx='100' cy='184' r='11' fill={CAP} />
					<ellipse
						cx='78'
						cy='84'
						rx='7'
						ry='22'
						transform='rotate(12 78 84)'
						fill='#fff'
						fillOpacity='0.3'
					/>
				</>
			)}

			{kind === 'icicle' && (
				<>
					<line
						x1='100'
						y1='4'
						x2='100'
						y2='28'
						stroke={STRING}
						strokeWidth='2'
					/>
					<rect x='89' y='26' width='22' height='16' rx='4' fill={CAP} />
					<path d='M76 42 L124 42 L108 188 Q100 198 92 188 Z' fill={gradient} />
					<path
						d='M88 58 L94 58 L99 150 L93 150 Z'
						fill='#fff'
						fillOpacity='0.35'
					/>
					<path
						d='M78 84 H122'
						stroke='#fff'
						strokeOpacity='0.5'
						strokeWidth='6'
					/>
				</>
			)}

			{kind === 'garland' && (
				<>
					<path
						d='M10 50 Q100 150 190 50'
						fill='none'
						stroke={STRING}
						strokeWidth='2'
					/>
					{curvePoints(9).map((point) => (
						<circle
							key={point.id}
							cx={point.x}
							cy={point.y + 8}
							r='12'
							fill={beadColors[point.id % beadColors.length]}
							stroke={shade}
							strokeOpacity='0.3'
						/>
					))}
				</>
			)}

			{kind === 'beads' && (
				<>
					<rect x='90' y='6' width='20' height='16' rx='4' fill={CAP} />
					<line
						x1='100'
						y1='20'
						x2='100'
						y2='46'
						stroke={STRING}
						strokeWidth='2'
					/>
					{ringPoints(16).map((point) => (
						<circle
							key={point.id}
							cx={point.x}
							cy={point.y + 8}
							r='9'
							fill={beadColors[point.id % beadColors.length]}
							stroke={shade}
							strokeOpacity='0.3'
						/>
					))}
				</>
			)}

			{kind === 'set' && (
				<>
					<g transform='translate(-8 62) scale(0.52)'>
						<Ball fill={gradient} pattern='plain' />
					</g>
					<g transform='translate(76 62) scale(0.52)'>
						<Ball fill={gradient} pattern='stripes' />
					</g>
					<g transform='translate(34 -4) scale(0.52)'>
						<Ball fill={gradient} pattern='dots' />
					</g>
				</>
			)}

			{kind === 'clock' && (
				<>
					<rect x='86' y='4' width='28' height='40' rx='5' fill={CAP} />
					<line
						x1='86'
						y1='24'
						x2='114'
						y2='24'
						stroke='#8a6d2b'
						strokeWidth='2'
					/>
					<circle cx='100' cy='122' r='64' fill={gradient} />
					<circle cx='100' cy='122' r='50' fill={CREAM} />
					{Array.from({ length: 12 }, (_, i) => {
						const angle = (i * Math.PI) / 6;
						return (
							<line
								key={`tick-${i + 1}`}
								x1={100 + 42 * Math.sin(angle)}
								y1={122 - 42 * Math.cos(angle)}
								x2={100 + 47 * Math.sin(angle)}
								y2={122 - 47 * Math.cos(angle)}
								stroke={shade}
								strokeWidth='3'
								strokeLinecap='round'
							/>
						);
					})}
					<line
						x1='100'
						y1='122'
						x2='100'
						y2='90'
						stroke='#2a211b'
						strokeWidth='4'
						strokeLinecap='round'
					/>
					<line
						x1='100'
						y1='122'
						x2='124'
						y2='134'
						stroke='#2a211b'
						strokeWidth='4'
						strokeLinecap='round'
					/>
					<circle cx='100' cy='122' r='5' fill={CAP} />
				</>
			)}
		</svg>
	);
};
