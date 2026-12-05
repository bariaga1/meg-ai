/**
 * Highlights scroll past on an ink band: a number and a few words on what
 * it was. The full stories live in the highlight boxes. The list is rendered twice so the loop is
 * seamless; the copy is hidden from screen readers.
 */
const ITEMS = [
  { metric: "$5M+", text: "in at-risk accounts renewed" },
  { metric: "25+", text: "Fortune 100 launches" },
  { metric: "10M+", text: "records feeding live dashboards" },
  { metric: "$500K+", text: "in refinery penalties avoided" },
  { metric: "40%", text: "less manual feedback review" },
];

export function Marquee() {
  return (
    <div className="marquee" role="region" aria-label="Career highlights">
      <div className="marquee__track">
        {[0, 1].map((copy) =>
          ITEMS.map((item) => (
            <span
              key={`${copy}-${item.metric}`}
              className="marquee__item"
              aria-hidden={copy === 1 ? true : undefined}
            >
              <span className="marquee__metric">{item.metric}</span>
              <span>{item.text}</span>
              <span className="marquee__star" aria-hidden>
                ✺
              </span>
            </span>
          )),
        )}
      </div>
    </div>
  );
}
