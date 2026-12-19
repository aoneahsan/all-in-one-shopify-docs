import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import { ECOSYSTEM_FEATURED } from '@site/src/data/ecosystem';
import styles from './styles.module.css';

/**
 * "More from Zaions": the developer's other products, above the footer on every docs page (rendered by the
 * `src/theme/Footer` wrapper). Every link is do-follow: these are our own products. Never Growthify itself.
 */
export default function MoreFromZaions(): ReactNode {
  return (
    <section className={styles.band} aria-labelledby="more-from-zaions">
      <div className="container">
        <h2 id="more-from-zaions" className={styles.title}>
          More from Zaions
        </h2>
        <p className={styles.lead}>
          More apps by Ahsan Mahmood, the developer who builds Growthify. None of them plug into your store; each
          link opens that product's own site.
        </p>
        <ul className={styles.grid}>
          {ECOSYSTEM_FEATURED.map((product) => (
            <li key={product.id} className={styles.card}>
              <h3 className={styles.name}>{product.name}</h3>
              <p>{product.line}</p>
              <a href={product.url} target="_blank" rel="noopener">
                Visit {product.visitName ?? product.name}
              </a>
            </li>
          ))}
        </ul>
        <Link className={styles.all} to="/ecosystem/">
          See all products from Zaions
        </Link>
      </div>
    </section>
  );
}
