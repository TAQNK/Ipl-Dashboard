# IPL dashboard font styles

Open preview.html to see the typography on a dashboard card. An internet connection is needed to load fonts from Google Fonts.

- Bebas Neue: large page titles and short score headings.
- Exo 2: navigation, team names, statistics and body text.

DaFont lists Bebas Neue at https://www.dafont.com/bebas-neue.font .
DaFont lists its Exo 2 download as personal-use only at https://www.dafont.com/exo-2.font .
The CSS instead loads the Google Fonts editions of both families, distributed under the SIL Open Font License.
License texts are available at https://github.com/google/fonts/tree/main/ofl/bebasneue and https://github.com/google/fonts/tree/main/ofl/exo2 .

Copy dashboard-fonts.css into your frontend and import it in your main CSS or entry point.
For Tailwind, put the import at the top of your stylesheet before other rules, or import the CSS from your React entry point.

Example JSX

    <h1 className="score-heading">IPL Dashboard</h1>
    <h2 className="section-heading">Chennai Super Kings</h2>
    <div className="stat-value">138</div>
    <div className="stat-label">Wins</div>

Tailwind arbitrary font classes also work after loading the fonts

    <h1 className="font-[var(--font-display)] text-5xl">IPL Dashboard</h1>
    <p className="font-[var(--font-ui)] text-base font-medium">Team statistics</p>
