export const ROUTES = {
	home: '/',
	catalog: '/catalog',
	product: (id: string) => `/product/${id}`,
	info: (slug: string) => `/info/${slug}`,
};

export const SITE = {
	name: 'Ёлочка',
	phone: '8 (496) 247 89-63',
	phoneHref: 'tel:+74962478963',
	email: 'sales@yolochka.ru',
	address: 'Клин, ул. Староямская, 4',
	hours: 'ежедневно 9:00-18:00, понедельник - выходной',
	founded: 1887,
};

/* Разделы без отдельного дизайна: открывается страница-заглушка */
export const INFO_PAGES: Record<string, string> = {
	cart: 'Корзина',
	profile: 'Профиль',
	contacts: 'Контакты',
	stores: 'Все точки продаж',
	corporate: 'Корпоративные заказы',
	history: 'О фабрике',
	masters: 'Мастера',
	museum: 'Музей',
	'how-to-order': 'Как оформить заказ',
	payment: 'Оплата',
	delivery: 'Доставка',
	returns: 'Возврат',
	faq: 'Частые вопросы',
	sizes: 'Размеры',
	care: 'Уход за игрушками',
};

export interface NavItem {
	label: string;
	to: string;
}

/* Пункты меню шапки; «Где купить», «Для компаний» и «О фабрике» ведут к блокам главной */
export const NAV_ITEMS: NavItem[] = [
	{ label: 'Каталог', to: ROUTES.catalog },
	{ label: 'Новинки', to: `${ROUTES.catalog}?new=1` },
	{ label: 'Где купить', to: '/#where' },
	{ label: 'Для компаний', to: '/#corporate' },
	{ label: 'О фабрике', to: '/#about' },
	{ label: 'Контакты', to: ROUTES.info('contacts') },
];

export const FOOTER_COLUMNS: { title: string; links: [string, string][] }[] = [
	{
		title: 'Покупателям',
		links: [
			['Как оформить заказ', 'how-to-order'],
			['Оплата', 'payment'],
			['Доставка', 'delivery'],
			['Возврат', 'returns'],
		],
	},
	{
		title: 'Фабрика',
		links: [
			['История', 'history'],
			['Мастера', 'masters'],
			['Музей', 'museum'],
			['Контакты', 'contacts'],
		],
	},
	{
		title: 'Помощь',
		links: [
			['Частые вопросы', 'faq'],
			['Размеры', 'sizes'],
			['Уход за игрушками', 'care'],
		],
	},
];
