import s from './EditorialHead.module.css';

export default function EditorialHead({ section, page, title, dek }) {
	return (
		<header className={s.heading}>
			<div className={s.folio}>
				<span>{section}</span>
				<span>{page}</span>
			</div>
			<h2>{title}</h2>
			<p>{dek}</p>
		</header>
	);
}
