import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { destinations, type Photograph } from './destinations';

import { guides } from './guides';

const [batanes] = destinations;


function Photo({ photo, hero = false }: { photo: Photograph; hero?: boolean }) {
  const widths = hero && photo.file === 'vayang' ? [640, 1280, 1920] : [480, 960];
  return <img
    src={`/media/${photo.file}-${widths[0]}.webp`}
    srcSet={widths.map(width => `/media/${photo.file}-${width}.webp ${width}w`).join(', ')}
    sizes={hero ? '(max-width: 700px) 100vw, 78vw' : '(max-width: 650px) 94vw, 31vw'}
    width={photo.width} height={photo.height} alt={photo.alt}
    loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : undefined}
  />;
}

function Shell({ children, story = false }: { children: ReactNode; story?: boolean }) {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="masthead">
      <a className="wordmark" href="/" aria-label="WANDER home">WANDER<span aria-hidden="true">✦</span></a>
      <nav aria-label="Main navigation">
        <a href="/#destinations">Destinations</a>
        <a href={story ? '#about' : '/#about'}>About</a>
      </nav>
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="footer" id="about">
      <div><p className="wordmark">WANDER</p><p>An independent travel journal about the Philippines.</p></div>
      <a href="#photo-credits">Photo credits <span aria-hidden="true">↗</span></a>
    </footer>
  </>;
}

function Credits({ photos }: { photos: readonly Photograph[] }) {
  return <section id="photo-credits" className="credits" aria-labelledby="credits-title">
    <h2 id="credits-title">Photo credits</h2>
    <ul>{photos.map(photo => <li key={photo.file}>
      <a href={photo.source}>{photo.caption}</a> by {photo.author} · <a href={`https://creativecommons.org/licenses/${photo.license.toLowerCase()}/4.0/`}>CC {photo.license} 4.0</a> · resized and converted to WebP
    </li>)}</ul>
  </section>;
}

function Home() {
  return <Shell>
    <section className="cover" aria-labelledby="cover-title">
      <div className="cover-copy">
        <p className="eyebrow">The Philippines · A travel journal</p>
        <h1 id="cover-title">A little <em>farther.</em></h1>
        <p>From the windswept hills of Batanes to the coves of Siquijor, discover three places worth slowing down for.</p>
        <a className="button" href="#destinations">Explore destinations <span aria-hidden="true">↓</span></a>
      </div>
      <figure className="cover-frame">
        <div className="aperture"><Photo photo={batanes.photo} hero /></div>
        <figcaption>{batanes.photo.caption}</figcaption>
      </figure>
    </section>
    <section className="destinations" id="destinations" aria-labelledby="destination-title">
      <div className="section-heading"><div><p className="eyebrow">The Philippines</p><h2 id="destination-title">Where to wander</h2></div></div>
      <div className="rail-controls" hidden>
        <button type="button" aria-controls="destination-list" aria-label="Previous destination">←</button>
        <button type="button" aria-controls="destination-list" aria-label="Next destination">→</button>
      </div>
      <ul className="destination-grid" id="destination-list">
        {destinations.map(place => <li key={place.slug}>
          <article className="destination-card">
            <Photo photo={place.photo} />
            <p className="eyebrow">{place.region}</p>
            <h3>{place.name}</h3>
            <p>{place.teaser}</p>
            <a className="story-link" href={`/destinations/${place.slug}/`}>Read the {place.name} story <span aria-hidden="true">↗</span></a>
          </article>
        </li>)}
      </ul>
    </section>
    <Credits photos={destinations.map(place => place.photo)} />
  </Shell>;
}

function Guide({ place }: { place: typeof destinations[number] }) {
  const guide = guides[place.slug];
  return <Shell story>
    <article className={`guide guide-${place.slug}`}>
      <header className="story-heading">
        <a className="back" href="/#destinations">← All destinations</a>
        <p className="eyebrow">{place.region}</p>
        <h1>{place.name}</h1>
        <p className="dek">{guide.deck}</p>
      </header>
      <figure className="story-frame"><div className="aperture"><Photo photo={place.photo} hero /></div><figcaption>{place.photo.caption} · {place.photo.author}</figcaption></figure>
      <div className="chapters">{guide.chapters.map(([title, body]) =>
        <section key={title}><h2>{title}</h2><p>{body}</p></section>
      )}</div>
      <aside className="visit"><h2>Planning your visit</h2><p>{guide.advice}</p>
        <p><a href={guide.visitor}>Local visitor information for {place.name}</a></p><a href={guide.source}>{guide.label}</a><small>Source checked 12 December 2026</small>
      </aside>
    </article>
    <Credits photos={[place.photo]} />
  </Shell>;
}

export const pages = [
  {
    file: 'index.html',
    metadata: renderToStaticMarkup(<><title>WANDER — A Philippine Travel Journal</title><meta name="description" content="Explore Batanes, Banaue, and Siquijor through an independent Philippine travel journal." /></>),
    content: renderToStaticMarkup(<Home />),
  },
  ...destinations.map(place => ({
    file: `destinations/${place.slug}/index.html`,
    metadata: renderToStaticMarkup(<><title>{place.name + ' — WANDER'}</title><meta name="description" content={guides[place.slug].deck} /></>),
    content: renderToStaticMarkup(<Guide place={place} />),
  })),
];
