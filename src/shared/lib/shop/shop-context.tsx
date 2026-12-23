import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
} from 'react';
import type { FC, ReactNode } from 'react';

interface ShopState {
	cart: Record<string, number>;
	favorites: string[];
}

interface ShopContextValue {
	cartCount: number;
	favoritesCount: number;
	getQuantity: (id: string) => number;
	addToCart: (id: string) => void;
	isFavorite: (id: string) => boolean;
	toggleFavorite: (id: string) => void;
}

const STORAGE_KEY = 'yolochka-shop';
const EMPTY_STATE: ShopState = { cart: {}, favorites: [] };

const readState = (): ShopState => {
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		return raw ? { ...EMPTY_STATE, ...JSON.parse(raw) } : EMPTY_STATE;
	} catch {
		return EMPTY_STATE;
	}
};

const ShopContext = createContext<ShopContextValue | null>(null);

/* Корзина и избранное хранятся в памяти и в localStorage */
export const ShopProvider: FC<{ children: ReactNode }> = ({ children }) => {
	const [state, setState] = useState<ShopState>(readState);

	useEffect(() => {
		try {
			window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
		} catch {
			/* хранилище недоступно: работаем без сохранения */
		}
	}, [state]);

	const addToCart = useCallback((id: string) => {
		setState((prev) => ({
			...prev,
			cart: { ...prev.cart, [id]: (prev.cart[id] ?? 0) + 1 },
		}));
	}, []);

	const toggleFavorite = useCallback((id: string) => {
		setState((prev) => ({
			...prev,
			favorites: prev.favorites.includes(id)
				? prev.favorites.filter((item) => item !== id)
				: [...prev.favorites, id],
		}));
	}, []);

	const value = useMemo<ShopContextValue>(
		() => ({
			cartCount: Object.values(state.cart).reduce((sum, n) => sum + n, 0),
			favoritesCount: state.favorites.length,
			getQuantity: (id) => state.cart[id] ?? 0,
			addToCart,
			isFavorite: (id) => state.favorites.includes(id),
			toggleFavorite,
		}),
		[state, addToCart, toggleFavorite]
	);

	return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export const useShop = (): ShopContextValue => {
	const ctx = useContext(ShopContext);
	if (!ctx) throw new Error('useShop нужно использовать внутри ShopProvider');
	return ctx;
};
