# The direction (approved 2027-01-01)

**An independent art magazine, made by someone who writes letters and asks questions of data.**

## Six rules for every screen
1. One idea per screen: one large image or one huge number, and few words.
2. One paper: nearly white (#faf9f5). The opening is dark because it is night. Lead projects may have their own color.
3. One typeface, Sentient, in regular weight. The custom "Sreekaran Reddy" lettering stays as it is.
4. One accent, ballpoint blue. It marks what matters: the current section, the next step, the key figure in a chart. Blue words can always be pressed; other headlines are ink (2027-01-02).
5. The next step is a solid blue rectangle or a blue underlined word. Everything else is smaller and quieter.
6. Movement only tells the story. Once the film ends, the page is still.

## Stays
The lettering, the night window with its ikat curtain, the letter and plane story, the giant Southwest number, the drawn characters (only in Experience, About and Writing), the black and white edition.

## Goes
The beige paper, marigold and teal buttons, hand-drawn button frames, ikat strips between sections, the dark navbar strip, and the plane inside the navbar.

## Order, one step at a time
1. Navbar on laptop and phone, with a clear black and white switch
2. Opening: night window, then "Next project" straight to Southwest as one flight
3. Projects: four full screens, then ten on shelves
4. Experience
5. About
6. Writing
7. Byline, Skills and Contact: built 2027-01-01, waiting for their "good". Ask Me under the letter: "not that good"; the tin cans were rejected too; then their drawn character in one chair, listening and talking: built 2027-01-01, waiting for their "good"
   Footer: the used-up pencil, finished 2027-01-01
8. Project pages (the resume page is gone: Resume opens the PDF)

Each step: a picture first, a yes, then built and tested on laptop and phone with real taps. The next step starts only when the user says this one is good.

## Notes for the steps
- Order on the front page since 2027-01-01, at their request: opening, byline, Experience, Projects, About, Writing, Skills, Contact. The menu follows it.
- Navbar (finished 2027-01-01, the user said it is good): on a laptop it is one impossibly long blue and black pencil (after Claes Oldenburg's giant everyday objects) with all sections printed on it, the current one carved to bare wood, and the black end as the edition switch. Phone shows Home, Projects, Experience and a More button (the user asked for More, not a sliding list); More opens the rest and takes the name of the section you are in. The current section is circled in blue ballpoint. The switch says "Black & white" in words.
- Opening (finished 2027-01-01, the user said it is good): the night window is the Lettersplus screen. "Next project" sends the letter out of it; it becomes a white airliner with a pen-blue tail and lands on the Southwest chart, whose bars are three strengths of that blue. No stop in between, no camera pull-back, no repeated headline.
- Projects (finished 2027-01-01, the user said it is good): four rooms of one color, each with one strange object, then ten objects on two white shelves. `components/projects/ProjectsGrid.jsx`, words in `data/projectCards.js`, photos made by `design/projects-draft/rooms.py`. Since 2027-01-01 FanHouse has the third room, at their request (finished, the user said both new pictures are good): two giant till receipts whose lengths are the spending before the membership (92¢ and 66¢ a day), printed by `design/projects-draft/receipts.js`. The loan forecast moved to the first spot on the shelves as a little green bank that says LOANS. Its old room, the emerald hose, is still the `pipe` scene in `rooms.py`; the earbuds are the real CMF Buds Pro 2 and the headphones the real Sony ULT Wear in Forest Gray. On a wide screen the four posters stack like cards: each waits at the top while the next slides up over it (CSS only, no script). The four different transitions (airplane window, cloth, thumb, boards) were removed on 2027-01-01 at the user's request; they are in `archive/room-moves`. The old cards are in `archive/project-browser`.
- Phone posters (built 2027-01-01, waiting for the user to say they are good): on phones and tablets held upright the four posters simply stack, each as tall as its words and its object; the card stacking is only for wide windows. A list of all 14 names was tried three ways (paper page with descriptions, wrapped names, strict grid) and rejected every time: no directory on the front page. Instead the first poster has one small link, "Skip to the other ten", to the shelves.
- Every screen size: nothing has a set width. Checked from 320 to 2560 wide. Resume sits beside the edition switch on phones, at their request.
- Experience (finished 2027-01-01, the user said it is good): opens on one miniature world with all three places, trees, roads, water and landmarks; a blue ballpoint arrow draws itself from each name to its building. Press a name or building to move in close to that place's white card model (school in the morning, site at noon, lab at dusk), whose front wall swings open as it arrives. Only the open room is painted blue and has the drawn me in it, as a paper cut-out. Code: `components/experience/`, `lib/models.js`. Photos: `design/experience-draft/` (`world.py`, `models.py`, `cutouts.js`, then `install.js`). The old street of drawn buildings is in `archive/experience-street/`.
- About (finished 2027-01-01): three screens made of chocolate. "It started with two chocolates": a giant bar is a bed, the drawn me asleep under its wrapper while a laptop says 12:00. "Seven pieces so far": a box with one chocolate per moment; the open one is in blue foil. "The last one is still empty": a paper cup waiting for the next team. Code in components/about/About.jsx, words in data/journeyData.js; the old game and comics are in archive/about-comics/. `design/about-draft/` (about.py, cutouts.js, grade.js, draft.js).
- Writing (built 2027-01-01, waiting for the user to say it is good): two screens. "Hard ideas, told simply": a plain wooden ruler laid through marbles, for the linear regression article. "Six more, before bed": a pile of giant books, each as thick as its reading time, the drawn me reading on top; the open book is blue and pulled out. Words from `data/articlesData.js`. Code in `components/articles/Writing.jsx`; the seven comic scenes are in `archive/articles-comics/`. `design/writing-draft/` (writing.py, cutouts.js, grade.js, plan.js, install.js, layers.js, words.png).
- Under the mouse (laptop only, off with Reduce Motion): things move with gravity and as whole objects, never as a tilted sticker. The ten shelf objects are pushed from the mouse's side, tip over the edge they stand on, fall back, knock and settle, heavy ones less (`lib/shelfGravity.js`, pictures by `design/projects-draft/props.js`). A whole book slides out of the pile and drags those on top for a moment (`design/writing-draft/layers.js`). A chocolate lifts in its paper cup (`design/about-draft/pieces.js`).
- Footer (finished 2027-01-01, the user said it is good): the navbar's blue pencil used down to a stub at the end of its line, "That's the whole pencil.", then Resume, LinkedIn, GitHub, Email. `components/shared/AppFooter.jsx`, addresses in `data/contact.js`, pencil made by `design/footer-draft/stub.py`. Rejected: the morning window, and a plain thank-you. The old delivery film is in `archive/delivery-film/`.
- Project pages (built for all 14 on 2027-01-01, waiting for the user to say they are good): a short version with one picture, one page of words with credits and one honest ending; and a long version in the same quiet type, in the standard order for its field (UX, causal, forecasting, prediction or product). Each part shows its main point, details fold behind a plus, things sit side by side, a contents list stays at the side. Words in `data/lightStories.js`, parts in `components/projects/LightStory.jsx` and `LightCharts.jsx`, long pages in `pages/projects/<slug>/long-version.jsx`. Older versions are in `archive/project-pages-2027/`.
- Byline links (2027-01-01, at the user's request): real buttons, not underlined words. "See my resume" is solid pen blue, LinkedIn, GitHub and Email are outlined. On phones the resume spans the width with the other three in an even row under it, all above the menu bar; the photo takes the space that is left.
