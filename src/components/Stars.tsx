export default function Stars({ value }: { value: number }) {
  if (!value || value <= 0) return null;
  const full = Math.round(value);
  return (
    <span className="stars" aria-label={`${value.toFixed(1)} / 5`}>
      {[1, 2, 3, 4, 5].map((n) => <span key={n} className={n <= full ? "on" : ""}>★</span>)}
      <small>{value.toFixed(1)}</small>
    </span>
  );
}
