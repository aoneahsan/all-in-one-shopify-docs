/**
 * The docs home page's long-form guide, between "What these docs cover" and the FAQ. Words live in
 * `src/data/homeGuide.ts` and `src/data/homeReference.ts`; this file only lays them out in the home's reading column.
 * Every link is a relative docs route, so `onBrokenLinks: 'throw'` checks them on each build.
 */
import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';

import { CONCEPTS, FIRST_TASK, GUIDE_INTRO, SETUP_STEPS, type DocsRef, type Step } from '@site/src/data/homeGuide';
import {
  DEVELOPER_NOTE,
  DEVELOPER_WAYS,
  GLOSSARY,
  MODULE_MAP,
  MODULE_MAP_NOTE,
  MORE_MODULE_PAGES,
  NOT_BUILT,
  TROUBLESHOOTING,
} from '@site/src/data/homeReference';
import styles from './styles.module.css';

function More({ link }: { link: DocsRef }): ReactNode {
  return (
    <p className={styles.more}>
      <Link to={link.to}>{link.label}</Link>
    </p>
  );
}

function Steps({ steps }: { steps: readonly Step[] }): ReactNode {
  return (
    <ol className={styles.steps}>
      {steps.map((step) => (
        <li key={step.title}>
          <strong>{step.title}.</strong> {step.body}
          {step.link ? (
            <>
              {' '}
              <Link to={step.link.to}>{step.link.label}</Link>
            </>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

/** Setup, first task, concepts, module map, troubleshooting, developers, not built, glossary. */
export default function HomeGuide(): ReactNode {
  return (
    <>
      <section aria-labelledby="setup">
        <Heading as="h2" id="setup">
          Set up a store, start to finish
        </Heading>
        <p>{GUIDE_INTRO}</p>
        <Steps steps={SETUP_STEPS} />
      </section>

      <section aria-labelledby="first-task">
        <Heading as="h2" id="first-task">
          Your first task: one popup, live on the storefront
        </Heading>
        <p>{FIRST_TASK.lead}</p>
        <Steps steps={FIRST_TASK.steps} />
        <p>{FIRST_TASK.after}</p>
        <More link={FIRST_TASK.link} />
      </section>

      <section aria-labelledby="concepts">
        <Heading as="h2" id="concepts">
          Six ideas the rest of the docs assume
        </Heading>
        {CONCEPTS.map((concept) => (
          <div key={concept.id}>
            <Heading as="h3" id={concept.id}>
              {concept.title}
            </Heading>
            {concept.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
            <More link={concept.link} />
          </div>
        ))}
      </section>

      <section aria-labelledby="module-map">
        <Heading as="h2" id="module-map">
          Where each module is documented
        </Heading>
        <div className={styles.scroll}>
          <table>
            <thead>
              <tr>
                <th scope="col">Module</th>
                <th scope="col">From plan</th>
                <th scope="col">What it covers</th>
                <th scope="col">Read</th>
              </tr>
            </thead>
            <tbody>
              {MODULE_MAP.map((row) => (
                <tr key={row.name}>
                  <th scope="row">{row.name}</th>
                  <td>{row.plan}</td>
                  <td>{row.does}</td>
                  <td>
                    <Link to={row.docs.to}>{row.docs.label}</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>{MODULE_MAP_NOTE}</p>
        <ul className={styles.inline}>
          {MORE_MODULE_PAGES.map((page) => (
            <li key={page.to}>
              <Link to={page.to}>{page.label}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="troubleshooting">
        <Heading as="h2" id="troubleshooting">
          Troubleshooting map
        </Heading>
        <p>Find the symptom, read the usual cause, then open the page.</p>
        <dl className={styles.map}>
          {TROUBLESHOOTING.map((row) => (
            <div key={row.symptom}>
              <dt>{row.symptom}</dt>
              <dd>
                {row.cause} <Link to={row.link.to}>{row.link.label}</Link>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="developers">
        <Heading as="h2" id="developers">
          Reaching a store from your own code
        </Heading>
        {DEVELOPER_WAYS.map((way, index) => (
          <div key={way.title}>
            <Heading as="h3" id={`developers-${index + 1}`}>
              {way.title}
            </Heading>
            <p>
              {way.body} <Link to={way.link.to}>{way.link.label}</Link>
            </p>
          </div>
        ))}
        <p>{DEVELOPER_NOTE}</p>
      </section>

      <section aria-labelledby="not-built">
        <Heading as="h2" id="not-built">
          Documented as not built yet
        </Heading>
        <p>
          These pages describe the product as it ships. When something is specified but not built, the module page says
          so, and the list below collects those lines in one place.
        </p>
        <ul>
          {NOT_BUILT.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="glossary">
        <Heading as="h2" id="glossary">
          Glossary
        </Heading>
        <dl className={styles.map}>
          {GLOSSARY.map((entry) => (
            <div key={entry.term}>
              <dt>{entry.term}</dt>
              <dd>{entry.definition}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
