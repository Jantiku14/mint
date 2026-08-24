import {useMemo, useState, type CSSProperties} from 'react';
import {createRoot} from 'react-dom/client';
import {Flower2, Heart, RotateCcw, Sparkles} from 'lucide-react';
import './styles.css';

type FlowerKind = 'rose' | 'peony' | 'lily';

type Flower = {
  kind: FlowerKind;
  x: number;
  y: number;
  scale: number;
  rotation: number;
  delay: number;
};

const flowerLayout: Flower[] = [
  {kind: 'peony', x: 49, y: 27, scale: 1.2, rotation: -8, delay: 0.08},
  {kind: 'rose', x: 35, y: 33, scale: 0.9, rotation: -18, delay: 0.14},
  {kind: 'lily', x: 65, y: 36, scale: 1.12, rotation: 16, delay: 0.2},
  {kind: 'rose', x: 54, y: 43, scale: 0.82, rotation: 10, delay: 0.26},
  {kind: 'peony', x: 29, y: 48, scale: 1.02, rotation: 12, delay: 0.32},
  {kind: 'rose', x: 70, y: 51, scale: 0.92, rotation: -12, delay: 0.38},
  {kind: 'lily', x: 43, y: 56, scale: 1, rotation: -24, delay: 0.44},
  {kind: 'peony', x: 59, y: 61, scale: 0.88, rotation: 18, delay: 0.5},
];

const dedications = [
  'For every quiet kindness, every bright morning, and every day still waiting for us.',
  'A garden that never fades, for the person who makes ordinary days feel rare.',
  'No season could hold all the ways you make this life more beautiful.',
];

function Blossom({flower, palette}: {flower: Flower; palette: number}) {
  return (
    <div
      className={`blossom blossom--${flower.kind} palette-${palette}`}
      style={{
        '--x': `${flower.x}%`,
        '--y': `${flower.y}%`,
        '--scale': flower.scale,
        '--rotation': `${flower.rotation}deg`,
        '--delay': `${flower.delay}s`,
      } as CSSProperties}
    >
      <span className="petal petal--one" />
      <span className="petal petal--two" />
      <span className="petal petal--three" />
      <span className="petal petal--four" />
      <span className="petal petal--five" />
      <span className="flower-center" />
    </div>
  );
}

function App() {
  const [palette, setPalette] = useState(0);
  const [noteOpen, setNoteOpen] = useState(false);
  const dedication = useMemo(() => dedications[palette % dedications.length], [palette]);

  const refreshBouquet = () => {
    setPalette((current) => (current + 1) % 3);
    setNoteOpen(false);
  };

  return (
    <main className="page-shell">
      <div className="grain" aria-hidden="true" />
      <div className="ambient ambient--one" aria-hidden="true" />
      <div className="ambient ambient--two" aria-hidden="true" />

      <header className="topbar">
        <a className="brand" href="#bouquet" aria-label="Everlasting Flowers home">
          <Flower2 size={20} strokeWidth={1.5} />
          <span>Everlasting Flowers</span>
        </a>
        <p className="edition">A private bouquet, kept in bloom</p>
      </header>

      <section className="hero" id="bouquet">
        <div className="copy-column">
          <p className="eyebrow"><Sparkles size={14} /> A little garden for Ladybug</p>
          <h1>Some flowers<br />should never <em>fade.</em></h1>
          <p className="intro">
            Roses for devotion, lilies for light, and peonies for every beautiful thing still to come.
            This bouquet stays exactly as it was given: full, warm, and yours.
          </p>

          <div className="actions">
            <button className="primary-action" type="button" onClick={() => setNoteOpen(true)}>
              <Heart size={17} fill="currentColor" />
              Read the dedication
            </button>
            <button className="secondary-action" type="button" onClick={refreshBouquet}>
              <RotateCcw size={16} />
              Change the blooms
            </button>
          </div>

          <div className="flower-key" aria-label="Flowers in this bouquet">
            <span>Garden rose</span><i />
            <span>White lily</span><i />
            <span>Blush peony</span>
          </div>
        </div>

        <div className="bouquet-stage" aria-label="An illustrated bouquet of roses, lilies, and peonies">
          <div className="halo" aria-hidden="true" />
          <div className="sprig sprig--left" aria-hidden="true">
            {Array.from({length: 7}, (_, index) => <span key={index} />)}
          </div>
          <div className="sprig sprig--right" aria-hidden="true">
            {Array.from({length: 7}, (_, index) => <span key={index} />)}
          </div>
          <div className="stems" aria-hidden="true">
            {Array.from({length: 8}, (_, index) => <span key={index} />)}
          </div>
          {flowerLayout.map((flower, index) => (
            <Blossom flower={flower} palette={palette} key={`${palette}-${index}`} />
          ))}
          <div className="wrap wrap--back" aria-hidden="true" />
          <div className="wrap wrap--front" aria-hidden="true" />
          <div className="ribbon" aria-hidden="true"><span /></div>
          <p className="bouquet-caption">Arranged with care<br /><span>August · forever</span></p>
        </div>
      </section>

      <footer>
        <span>Made to outlast the seasons</span>
        <span className="footer-mark"><Heart size={13} fill="currentColor" /> Always in bloom</span>
      </footer>

      {noteOpen && (
        <div className="note-backdrop" role="presentation" onMouseDown={() => setNoteOpen(false)}>
          <section className="note-card" role="dialog" aria-modal="true" aria-labelledby="note-title" onMouseDown={(event) => event.stopPropagation()}>
            <button className="note-close" type="button" onClick={() => setNoteOpen(false)} aria-label="Close dedication">×</button>
            <p className="note-kicker">A note for Ladybug</p>
            <h2 id="note-title">My favorite place is any day beside you.</h2>
            <p>{dedication}</p>
            <div className="signature">Always yours</div>
          </section>
        </div>
      )}
    </main>
  );
}

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element not found');
}

createRoot(rootElement).render(<App />);
