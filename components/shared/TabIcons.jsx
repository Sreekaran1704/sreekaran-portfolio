// The phone tab bar's own icons: things from a newsroom, all drawn with one
// line weight on one 24px grid, so they belong to this paper and to each other.
const Icon = ({ children }) => (
	<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
		{children}
	</svg>
);

// A folded newspaper: headline, picture, column.
export const PaperIcon = () => (
	<Icon>
		<path d="M3.5 5h13v13.2a1.8 1.8 0 0 0 1.8 1.8H5.3a1.8 1.8 0 0 1-1.8-1.8Z" />
		<path d="M16.5 9h4v9.2a1.8 1.8 0 0 1-3.6 0" />
		<path d="M6.8 8.6h6.4" strokeWidth="2.4" />
		<path d="M6.8 12.4h2.6v3.6H6.8Z" fill="currentColor" stroke="none" />
		<path d="M11.6 12.6h1.8M11.6 15.8h1.8" />
	</Icon>
);

// A stack of case files, the top one open to view.
export const FilesIcon = () => (
	<Icon>
		<path d="M4 10h16v10H4Z" />
		<path d="M6 6.8h12M8.2 3.8h7.6" />
		<path d="M9.4 14h5.2" strokeWidth="2.4" />
	</Icon>
);

export const BagIcon = () => (
	<Icon>
		<path d="M3.5 8h17v11.5h-17Z" />
		<path d="M8.8 8V4.8h6.4V8M3.5 13h6.4M14.1 13h6.4" />
		<path d="M10.2 11.4h3.6v3.2h-3.6Z" fill="currentColor" stroke="none" />
	</Icon>
);

// A fountain pen's nib.
export const NibIcon = () => (
	<Icon>
		<path d="M12 21 6.2 11.6 8.6 6h6.8l2.4 5.6Z" />
		<path d="M8.6 3.2h6.8M12 21v-7.4" />
		<circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
	</Icon>
);

export const MoreIcon = () => (
	<Icon>
		<g fill="currentColor" stroke="none">
			<circle cx="5.2" cy="12" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="18.8" cy="12" r="2" />
		</g>
	</Icon>
);

// The portrait that runs beside a byline.
export const PortraitIcon = () => (
	<Icon>
		<path d="M4 3.5h16v17H4Z" />
		<circle cx="12" cy="9.6" r="2.9" />
		<path d="M6.8 20.2c.4-3.2 2.4-5 5.2-5s4.8 1.8 5.2 5" />
	</Icon>
);

// A block of metal type.
export const TypeIcon = () => (
	<Icon>
		<path d="M4 3.5h16v13H4ZM4 20.5h16" />
		<path d="m8.6 13.2 3.4-7 3.4 7M9.8 11h4.4" />
	</Icon>
);

// A stamped envelope.
export const LetterIcon = () => (
	<Icon>
		<path d="M3 5.5h18v13.5H3Z" />
		<path d="m3.4 6 8.6 7.2L20.6 6" />
	</Icon>
);

export const PageIcon = () => (
	<Icon>
		<path d="M5 3.5h14v17H5Z" />
		<path d="M8.4 7.6h7.2" strokeWidth="2.4" />
		<path d="M8.4 11.8h7.2M8.4 15.8h4.6" />
	</Icon>
);

export const CapIcon = () => (
	<Icon>
		<path d="m2.8 9.4 9.2-4.6 9.2 4.6-9.2 4.6Z" />
		<path d="M6.8 11.6v4.8c1.4 1.4 3.2 2 5.2 2s3.8-.6 5.2-2v-4.8M21.2 9.6v5.2" />
	</Icon>
);

export const BackIcon = () => (
	<Icon><path d="M20 12H4.5M11 5.2 4.2 12l6.8 6.8" /></Icon>
);
