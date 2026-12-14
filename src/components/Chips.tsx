export const Chips = ({ tags }: { tags?: string[] }) =>
  tags && tags.length > 0 ? (
    <div className="rv-chips">
      {tags.map((tag, index) => (
        <span key={tag} className={index === 0 ? "rv-chip rv-chip--active" : "rv-chip"}>{tag}</span>
      ))}
    </div>
  ) : null;
