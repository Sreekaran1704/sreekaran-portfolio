// The short stories behind the big rooms (components/projects/RoomStory.jsx): one big sentence and one short line a screen.
// Every number is from the project's own study. `photo` is a picture made by design/projects-draft/rooms.py.
export const ROOM_PAGES = ['/projects/fanhouse-membership-analysis', '/projects/fanhouse-membership-analysis/full-study', '/projects/nothing-x-one-handed-redesign', '/projects/nothing-x-one-handed-redesign/all-screens', '/projects/lookback-daily-memory-journal', '/projects/lookback-daily-memory-journal/long-version'];
// A title in two parts starts its second part on a new line. `lift`: on a short phone the photo may go up further, clear of the menu.

export const fanhouse = [
	{
		photo: 'after',
		alt: 'Two giant till receipts from a shop called FanHouse, pinned to a marigold wall. After the membership opened, members spend 96¢ a day and everyone else 79¢.',
		title: 'Members spend more. So the membership works, right?',
		line: 'I made up a store called FanHouse to find out.',
	},
	{
		photo: 'deal',
		alt: 'A cream membership card, as big as the wall, hangs from a red pin. It says FanHouse, Member, $99 a year, 10% off.',
		title: 'Here’s the deal. $99 a year, and you get 10% off.',
		line: 'Plus coins to spend next time. So who would join?',
	},
	{
		photo: 'receipts',
		alt: 'The same wall, before the membership. The people who would later join already spend 92¢ a day, and everyone else 66¢.',
		title: 'Not so fast. They already spent more before it existed.',
		line: 'Big spenders are the ones who join. A discount is worth more to them.',
	},
	{
		photo: 'twins',
		alt: 'Two identical blue FanHouse shopping bags, side by side. Only one has a small card that says Member.',
		title: 'So I gave each member a twin.',
		line: 'Someone who shopped the same way, but never joined. Now I could compare them fairly.',
	},
	{
		photo: 'change',
		alt: 'Two receipts, each hanging over a FanHouse bag. The twins went from 87¢ a day to 94¢. The members, whose bag has the Member card, went from 87¢ to 93¢.',
		title: 'Both paid 87¢ a day. Then I watched what changed.',
		line: 'Both went up. The twins went up a little more, with no membership at all.',
	},
	{
		photo: 'penny',
		alt: 'A copper penny as tall as the wall, with a small shopping bag at its foot.',
		title: 'Members took home more. They paid a penny less.',
		line: 'Discounts ate the difference. And a penny a day is so small, it could be nothing.',
	},
];

// The red ladder tells this one: up to the corner, far too short, on the floor, and back for the button that should stay hard to reach.
export const nothing = [
	{
		photo: 'phone',
		alt: 'A phone as tall as the wall shows the Nothing X app. A red ladder leans on it, up to the two buttons in the top corner.',
		title: 'I shouldn’t need a ladder to reach a button.',
		line: 'The Nothing X app runs my earbuds. I use it with one hand almost every time.',
	},
	{
		photo: 'corners',
		lift: true,
		alt: 'The same phone. Red rings mark three buttons in its top corners: my devices, account and add device. The ladder beside it is far too short to reach them.',
		title: 'The three I tap most were up in the corners.',
		line: 'So every tap meant shuffling my grip.',
	},
	{
		photo: 'down',
		lift: true,
		alt: 'The phone with my redesign. The same three buttons are ringed in red, now in a bar at the bottom. The ladder lies on the floor.',
		title: 'So I moved the buttons, not my hand.',
		line: 'All three now sit in one bar, where my thumb already is.',
	},
	{
		photo: 'twelve',
		lift: true,
		alt: 'Twelve phones in three rows on the wall, each with one of the screens I redesigned.',
		title: ['The top is for looking.', 'The bottom is for tapping.'],
		line: 'I redrew 12 screens with that one rule.',
	},
	{
		photo: 'sliders',
		lift: true,
		alt: 'Two phones side by side. One has the app’s round equaliser dial. The other has my version, with seven sliders under a display.',
		title: 'The sound dial became sliders.',
		line: 'A round dial hides what it’s doing. You can see a slider move.',
	},
	{
		photo: 'reset',
		lift: true,
		alt: 'The Controls screen in my redesign. The tall ladder is back, and leads up to Reset, ringed in red in the top corner.',
		title: 'One button kept its ladder.',
		line: 'Reset wipes every gesture I’ve set up. A stray thumb shouldn’t be able to do that.',
	},
];
