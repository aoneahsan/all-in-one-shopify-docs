import type { ReactNode } from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import { CATEGORY_LABELS, ECOSYSTEM_PRODUCTS, ECOSYSTEM_VENDORED_ON } from '@site/src/data/ecosystem';
import styles from './ecosystem.module.css';

const longDate = (day: string): string =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

/** /ecosystem/: every other live product by the developer who builds Growthify, with its site and docs. */
export default function EcosystemPage(): ReactNode {
  return (
    <Layout
      title="Products by Ahsan Mahmood (Zaions)"
      description="Every other live product by Ahsan Mahmood, the developer behind Growthify: what each one is for, a few facts, and links to its site and docs."
    >
      <main className="container margin-vert--xl">
        <Heading as="h1">Products from Zaions</Heading>
        <p className={styles.lead}>
          Growthify is one of {ECOSYSTEM_PRODUCTS.length + 1} products Ahsan Mahmood builds under Zaions. The other{' '}
          {ECOSYSTEM_PRODUCTS.length} are below. None of them connect to your Shopify store; each is its own product,
          with its own site and, where it has one, its own docs.
        </p>
        <ul className={styles.grid}>
          {ECOSYSTEM_PRODUCTS.map((product) => (
            <li key={product.id} className={styles.card}>
              <span className={styles.category}>{CATEGORY_LABELS[product.category] ?? product.category}</span>
              <Heading as="h2" className={styles.name}>
                {product.name}
              </Heading>
              <p>{product.line}</p>
              <ul className={styles.facts}>
                {product.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              <p className={styles.links}>
                <a href={product.url} target="_blank" rel="noopener">
                  Visit {product.visitName ?? product.name}
                </a>
                {product.docsUrl ? (
                  <a href={product.docsUrl} target="_blank" rel="noopener">
                    Read the {product.name} documentation
                  </a>
                ) : null}
              </p>
            </li>
          ))}
        </ul>
        <p className={styles.updated}>List taken from the Zaions product roster on {longDate(ECOSYSTEM_VENDORED_ON)}.</p>
      </main>
    </Layout>
  );
}
