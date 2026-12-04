import { PHYSICS_DIAGRAMS } from '../data/fizyka/diagrams';
import { RUBIK_DIAGRAMS } from '../data/rubik/diagrams';
import { INFORMATYKA_DIAGRAMS } from '../data/informatyka/diagrams';
import { ANGIELSKI_DIAGRAMS } from '../data/angielski/diagrams';
import { ANGIELSKI_DJ_DIAGRAMS } from '../data/angielski-dj/diagrams';
import { OITTII_DIAGRAMS } from '../data/oittii/diagrams';

const ALL_DIAGRAMS = {
  ...PHYSICS_DIAGRAMS,
  ...RUBIK_DIAGRAMS,
  ...INFORMATYKA_DIAGRAMS,
  ...ANGIELSKI_DIAGRAMS,
  ...ANGIELSKI_DJ_DIAGRAMS,
  ...OITTII_DIAGRAMS,
};

/**
 * Renders vector SVG diagrams (Physics & Rubik) that adapt to light/dark themes via CSS variables.
 */
export function DiagramRenderer({ svgId, title, caption, alt }) {
  const renderSvg = ALL_DIAGRAMS[svgId];

  return (
    <figure className="diagram-card">
      {title && <figcaption className="diagram-title">{title}</figcaption>}
      <div className="diagram-canvas" role="img" aria-label={alt || title || svgId}>
        {renderSvg ? (
          renderSvg()
        ) : (
          <div className="diagram-placeholder">
            Schemat w przygotowaniu: <code>{svgId}</code>
          </div>
        )}
      </div>
      {caption && <div className="diagram-caption">{caption}</div>}
    </figure>
  );
}
