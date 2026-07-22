import useReveal from '../hooks/useReveal.js';

/**
 * Reusable product section. Pass either `image` (single hero shot,
 * optionally with a `statTag`) or `images` (array of 2 for the
 * side-by-side "media-duo" layout used by Shilajit/Saffron).
 * `extraImage` renders a full-width image beneath the grid, used by
 * the Saffron and Dry Fruits sections for their secondary poster shot.
 */
export default function ProductSection({
  id,
  accent,
  reverse = false,
  eyebrow,
  title,
  titleEm,
  lead,
  chips = [],
  specs = [],
  ctaStyle,
  image,
  images,
  statTag,
  extraImage,
  extraImageAlt
}) {
  const copyRef = useReveal();
  const mediaRef = useReveal();
  const extraRef = useReveal();

  return (
    <section className="product" id={id}>
      <div className="container">
        <div className={`prod-grid${reverse ? ' reverse' : ''}`}>
          <div className="prod-copy reveal" ref={copyRef}>
            <p className="eyebrow">{eyebrow}</p>
            <div className={`divider-rule ${accent}`}></div>
            <h2>
              {title}
              {titleEm && (
                <>
                  <br />
                  <em style={{ fontStyle: 'italic', fontWeight: 300 }}>{titleEm}</em>
                </>
              )}
            </h2>
            <p className="lead">{lead}</p>

            {chips.length > 0 && (
              <div className="chip-row">
                {chips.map((chip) => (
                  <span key={chip} className={`chip ${accent}`}>
                    {chip}
                  </span>
                ))}
              </div>
            )}

            {specs.length > 0 && (
              <div className="spec-list">
                {specs.map((spec) => (
                  <div key={spec.label}>
                    <b>{spec.label}</b>
                    {spec.value}
                  </div>
                ))}
              </div>
            )}

            <a href="#contact" className="btn btn-gold" style={ctaStyle}>
              Order This Pack
            </a>
          </div>

          <div className="prod-media reveal" ref={mediaRef}>
            {images ? (
              <div className="media-duo">
                {images.map((img) => (
                  <div className="prod-media" key={img.src}>
                    <img src={img.src} alt={img.alt} />
                  </div>
                ))}
              </div>
            ) : (
              <>
                <img src={image.src} alt={image.alt} />
                {statTag && (
                  <div className="stat-tag">
                    <b>{statTag.big}</b>
                    {statTag.small}
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {extraImage && (
          <div className="reveal" style={{ marginTop: 70 }} ref={extraRef}>
            <div className="prod-media">
              <img src={extraImage} alt={extraImageAlt} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
