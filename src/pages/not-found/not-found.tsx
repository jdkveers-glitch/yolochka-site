import type { FC } from 'react';

import { ROUTES } from '../../shared/config/site';
import { Button } from '../../shared/ui/button/button';
import { StubPanel } from '../../shared/ui/stub-panel/stub-panel';

export const NotFound: FC = () => (
	<StubPanel
		title='Страница не найдена'
		text='Такого адреса нет. Перейдите на главную или в каталог.'>
		<Button to={ROUTES.home}>На главную</Button>
		<Button to={ROUTES.catalog} variant='secondary'>
			В каталог
		</Button>
	</StubPanel>
);
