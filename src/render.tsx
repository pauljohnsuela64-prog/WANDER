import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { destinations, type Photograph } from './destinations';

const [batanes] = destinations;
const batanesPath = '/destinations/batanes/';

function Photo({ photo, hero = false }: { photo: Photograph; hero?: boolean }) {
  const widths = hero ? [640, 1280, 1920] : [480, 960];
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
        <Photo photo={batanes.photo} hero />
        <figcaption>{batanes.photo.caption}</figcaption>
      </figure>
    </section>
    <section className="destinations" id="destinations" aria-labelledby="destination-title">
      <div className="section-heading"><div><p className="eyebrow">The Philippines</p><h2 id="destination-title">Where to wander</h2></div></div>
      <ul className="destination-grid">
        {destinations.map(place => <li key={place.slug}>
          <article className="destination-card">
            <Photo photo={place.photo} />
            <p className="eyebrow">{place.region}</p>
            <h3>{place.name}</h3>
            <p>{place.teaser}</p>
            {place.slug === 'batanes' ? <a className="story-link" href={batanesPath}>Read the Batanes story <span aria-hidden="true">↗</span></a> : null}
          </article>
        </li>)}
      </ul>
    </section>
    <Credits photos={destinations.map(place => place.photo)} />
  </Shell>;
}

function Batanes() {
  return <Shell story>
    <article>
      <header className="story-heading">
        <a className="back" href="/#destinations"><span aria-hidden="true">←</span> All destinations</a>
        <p className="eyebrow">Batan Island · Northern Philippines</p>
        <h1>Batanes</h1>
        <p className="dek">A walk along the green edge of Batan.</p>
      </header>
      <figure className="story-frame">
        <Photo photo={batanes.photo} hero />
        <figcaption>{batanes.photo.caption}</figcaption>
      </figure>
      <section className="story-body">
        <h2>Where the hills meet the sea</h2>
        <p>From the Vayang Rolling Hills near Basco, the land falls away in broad folds. Follow the ridgeline with your eyes and the slopes give way to open water. At sunset, the light picks out each fold in the grass.</p>
        <p>WANDER begins here, with a landscape that rewards a closer look.</p>
      </section>
    </article>
    <Credits photos={[batanes.photo]} />
  </Shell>;
}

export const pages = [
  {
    file: 'index.html',
    metadata: renderToStaticMarkup(<><title>WANDER — A Philippine Travel Journal</title><meta name="description" content="Explore Batanes, Banaue, and Siquijor through an independent Philippine travel journal." /></>),
    content: renderToStaticMarkup(<Home />),
  },
  {
    file: 'destinations/batanes/index.html',
    metadata: renderToStaticMarkup(<><title>Batanes — WANDER</title><meta name="description" content="Take a closer look at the Vayang Rolling Hills near Basco, Batanes." /></>),
    content: renderToStaticMarkup(<Batanes />),
  },
];

