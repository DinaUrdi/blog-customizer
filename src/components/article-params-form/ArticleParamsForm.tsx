import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import clsx from 'clsx';
import styles from './ArticleParamsForm.module.scss';
import { useRef, useEffect, useState } from 'react';
import {
	backgroundColors,
	contentWidthArr,
	defaultArticleState,
	fontColors,
	fontFamilyOptions,
	fontSizeOptions,
	ArticleStateType,
} from 'src/constants/articleProps';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';

interface ArticleParamsFormProps {
	isOpen: boolean;
	onToggle: () => void;
	setParams: React.Dispatch<React.SetStateAction<typeof defaultArticleState>>;
	params: ArticleStateType;
}

export const ArticleParamsForm = ({
	isOpen,
	onToggle,
	setParams,
	params,
}: ArticleParamsFormProps) => {
	const asideRef = useRef<HTMLElement>(null);
	const [formParams, setFormParams] = useState(params);

	useEffect(() => {
		if (isOpen) setFormParams(params);
	}, [params]);

	useEffect(() => {
		if (!isOpen) return;
		const handleClickOutside = (evt: MouseEvent) => {
			const target = evt.target as HTMLElement;
			if (
				asideRef.current &&
				!asideRef.current.contains(target as Node) &&
				!target.closest('[data-toggle="sidebar"]')
			) {
				onToggle();
			}
		};
		document.addEventListener('mousedown', handleClickOutside);

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [onToggle]);

	const handleReset = () => {
		setFormParams(defaultArticleState);
		setParams(defaultArticleState);
	};

	const handleApply = () => {
		setParams(formParams);
	};

	return (
		<>
			<ArrowButton data-toggle='sidebar' isOpen={isOpen} onClick={onToggle} />
			<aside
				className={clsx(styles.container, {
					[styles.container_open]: isOpen,
				})}
				ref={asideRef}>
				<form className={styles.form}>
					<h2 className={styles.sidebarTitle}>Задайте параметры</h2>
					<Select
						title='Шрифт'
						selected={formParams.fontFamilyOption}
						options={fontFamilyOptions}
						onChange={(option) =>
							setFormParams((prev) => ({ ...prev, fontFamilyOption: option }))
						}
					/>
					<RadioGroup
						title='Размер'
						name='fontSize'
						selected={formParams.fontSizeOption}
						options={fontSizeOptions}
						onChange={(option) =>
							setFormParams((prev) => ({ ...prev, fontSizeOption: option }))
						}
					/>
					<Select
						title='Цвет шрифта'
						selected={formParams.fontColor}
						options={fontColors}
						onChange={(option) =>
							setFormParams((prev) => ({ ...prev, fontColor: option }))
						}
					/>

					<Separator />

					<Select
						title='Цвет фона'
						selected={formParams.backgroundColor}
						options={backgroundColors}
						onChange={(option) =>
							setFormParams((prev) => ({ ...prev, backgroundColor: option }))
						}
					/>
					<Select
						title='Ширина контента'
						selected={formParams.contentWidth}
						options={contentWidthArr}
						onChange={(option) =>
							setFormParams((prev) => ({ ...prev, contentWidth: option }))
						}
					/>
					<div className={styles.bottomContainer}>
						<Button
							title='Сбросить'
							htmlType='reset'
							type='clear'
							onClick={handleReset}
						/>
						<Button
							title='Применить'
							htmlType='button'
							type='apply'
							onClick={handleApply}
						/>
					</div>
				</form>
			</aside>
		</>
	);
};
