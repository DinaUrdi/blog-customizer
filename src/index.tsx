import { createRoot } from 'react-dom/client';
import { StrictMode, CSSProperties, useState } from 'react';
import clsx from 'clsx';

import { Article } from './components/article/Article';
import { ArticleParamsForm } from './components/article-params-form/ArticleParamsForm';
import { defaultArticleState } from './constants/articleProps';

import './styles/index.scss';
import styles from './styles/index.module.scss';

const domNode = document.getElementById('root') as HTMLDivElement;
const root = createRoot(domNode);

const App = () => {
	const [isSideBarOpen, setIsSideBarOpen] = useState(false);
	function toggleSideBar() {
		setIsSideBarOpen(!isSideBarOpen);
	}

	const [params, setParams] = useState(defaultArticleState);

	return (
		<main
			className={clsx(styles.main)}
			style={
				{
					'--font-family': params.fontFamilyOption.value,
					'--font-size': params.fontSizeOption.value,
					'--font-color': params.fontColor.value,
					'--container-width': params.contentWidth.value,
					'--bg-color': params.backgroundColor.value,
				} as CSSProperties
			}>
			<ArticleParamsForm
				isOpen={isSideBarOpen}
				onToggle={toggleSideBar}
				setParams={setParams}
				params={params}
			/>
			<Article params={params} />
		</main>
	);
};

root.render(
	<StrictMode>
		<App />
	</StrictMode>
);
