export default function NewsPromo() {
  return (
    <section className="panel news-panel">
      <h2>News / Promo</h2>
      <div className="promo-row" aria-hidden="true">
        <div className="promo-placeholder main-promo" />
        <div className="promo-placeholder side-promo" />
      </div>
      <div className="slider-dots" aria-hidden="true"><span className="selected" /><i /><i /><i /></div>
    </section>
  );
}