// Warangal's stone gateway, the Kakatiya Kala Thoranam, drawn from photographs:
// four pillars in two pairs, one long beam held by curved brackets, a row of
// openings above it, stone buds hanging below, and a swan at each end.
// Stands on 0,0 and is 116 wide and 90 tall. The colours are the caller's.
const SWAN = 'M-10-11C-10-3-6 0 0 0C7 0 9-5 6-9C4.5-11 5-13.5 7-13.5L11.5-12.5C11-19 1-20 .8-12C.7-8-5-7-10-11Z';

export default function WarangalGate({ stone, shade, sky, line, width = 2 }) {
	const side = (
		<>
			<path d="M54-62Q55-50 45-46Q42-44 40-38V-62Z" />
			<path d="M30 0V-62H41V0ZM15 0V-62H26V0Z" />
			<path d="M30-24H41M30-42H41M15-24H26M15-42H26" fill="none" />
		</>
	);
	return (
		<g stroke={line} strokeWidth={width} strokeLinejoin="round" fill={stone}>
			{side}
			<g transform="scale(-1 1)">{side}</g>
			<path d="M-11-62L-7-55L-3-62ZM-4-62L0-55L4-62ZM3-62L7-55L11-62Z" fill={shade} />
			<path d="M-35-71V-84H35V-71Z" />
			<path d="M-14-73V-79Q-10.5-84-7-79V-73ZM-3.5-73V-79Q0-84 3.5-79V-73ZM7-73V-79Q10.5-84 14-79V-73Z" fill={sky} />
			<path d="M-58-61V-71H58V-61Z" />
			<path d={SWAN} transform="translate(-48 -71)" fill={shade} />
			<path d={SWAN} transform="translate(48 -71) scale(-1 1)" fill={shade} />
		</g>
	);
}
