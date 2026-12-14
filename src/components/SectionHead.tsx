export const SectionHead = ({ num, title }: { num: string; title: string }) => (
  <div className="rv-section-head">
    <span className="rv-eyebrow rv-section-head__num">{num}</span>
    <span className="rv-eyebrow">{title}</span>
    <div className="rv-section-head__rule" aria-hidden="true" />
  </div>
);
