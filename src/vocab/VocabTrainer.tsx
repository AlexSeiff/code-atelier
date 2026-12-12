import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '../CodeBlock';
import { boxes, isoDate, rate, readProgress, stateOf, useDeck, writeCard, type VocabProgress } from './leitner';
import './vocab.css';

const typingTarget = (element: Element | null) =>
  element instanceof HTMLElement && (element.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(element.tagName));
// These already react to Space and Enter on their own.
const interactiveTarget = (element: Element | null) =>
  element instanceof HTMLElement && /^(BUTTON|A|SUMMARY)$/.test(element.tagName);

export function VocabTrainer({ language }: { language: string }) {
  const { t, i18n } = useTranslation();
  const [initial] = useState(readProgress);
  const [progress, setProgress] = useState<VocabProgress>(initial.value);
  const [storageError, setStorageError] = useState(initial.error);
  const [revealedId, setRevealedId] = useState<string | null>(null);
  const revealButton = useRef<HTMLButtonElement>(null);
  const knownButton = useRef<HTMLButtonElement>(null);
  const doneHeading = useRef<HTMLHeadingElement>(null);
  const focusAfterRating = useRef(false);

  const deck = useDeck(language);
  const today = isoDate(new Date());
  const states = deck.map(card => ({ card, state: stateOf(progress, language, card.id, today) }));
  const queue = states.filter(({ state }) => state.due <= today);
  const current = queue[0];
  const revealed = current !== undefined && revealedId === current.card.id;
  const perBox = boxes.map(box => states.filter(({ state }) => state.box === box).length);
  const nextDue = states.reduce<string | null>((soonest, { state }) => soonest === null || state.due < soonest ? state.due : soonest, null);
  const nextDueLabel = nextDue && new Date(`${nextDue}T00:00:00`).toLocaleDateString(i18n.resolvedLanguage ?? i18n.language, { weekday: 'long', day: 'numeric', month: 'long' });

  function reveal() {
    if (current) setRevealedId(current.card.id);
  }

  function answer(known: boolean) {
    if (!current || !revealed) return;
    const state = rate(current.state, known, today);
    const saved = writeCard(language, current.card.id, state);
    setProgress(saved.value ?? { ...progress, [language]: { ...progress[language], [current.card.id]: state } });
    setRevealedId(null);
    focusAfterRating.current = true;
    if (!saved.ok) setStorageError(true);
  }

  useEffect(() => {
    if (revealed) knownButton.current?.focus();
  }, [revealed]);

  useEffect(() => {
    if (!focusAfterRating.current) return;
    focusAfterRating.current = false;
    (revealButton.current ?? doneHeading.current)?.focus();
  }, [current?.card.id]);

  useEffect(() => {
    const keyboard = (event: KeyboardEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || typingTarget(target) || target?.closest('dialog')) return;
      if ((event.key === ' ' || event.key === 'Enter') && !revealed && !interactiveTarget(target)) {
        if (!current) return;
        event.preventDefault();
        reveal();
      } else if (revealed && (event.key === '1' || event.key === '2')) {
        event.preventDefault();
        answer(event.key === '1');
      }
    };
    window.addEventListener('keydown', keyboard);
    return () => window.removeEventListener('keydown', keyboard);
  });

  return <section className="alternate-page vocab-page" aria-labelledby="vocab-title">
    <p className="eyebrow">{t('app.vocab.eyebrow', { language: language.toUpperCase() })}</p>
    <h1 id="vocab-title">{t('app.vocab.title')}</h1>
    <p className="alternate-lead">{t('app.vocab.lead')}</p>
    {storageError && <p className="storage-warning" role="alert">{t('app.vocab.storageError')}</p>}

    <div className="vocab-stats">
      <p className="vocab-due">{t('app.vocab.dueCount', { due: queue.length, total: deck.length })}</p>
      <ol className="vocab-boxes" aria-label={t('app.vocab.boxesAria')}>
        {boxes.map((box, i) => <li key={box}><span>{t('app.vocab.box', { box })}</span><strong>{perBox[i]}</strong></li>)}
      </ol>
    </div>

    {current
      ? <article className="vocab-card" aria-labelledby="vocab-term">
        <div className="vocab-card-top"><span className="vocab-badge">{language}</span><span>{t('app.vocab.box', { box: current.state.box })}</span></div>
        <h2 id="vocab-term" className="vocab-term"><code>{current.card.term}</code></h2>
        {revealed
          ? <div className="vocab-answer">
            <p>{current.card.explanation}</p>
            <CodeBlock code={current.card.example} language={language} />
            <div className="vocab-rate">
              <button ref={knownButton} className="primary-button" onClick={() => answer(true)}>{t('app.vocab.known')} <kbd aria-hidden="true">1</kbd></button>
              <button className="outline-button" onClick={() => answer(false)}>{t('app.vocab.again')} <kbd aria-hidden="true">2</kbd></button>
            </div>
          </div>
          : <button ref={revealButton} className="primary-button vocab-reveal" onClick={reveal}>{t('app.vocab.reveal')} <kbd aria-hidden="true">{t('app.vocab.revealKey')}</kbd></button>}
      </article>
      : <div className="vocab-done" role="status">
        <h2 ref={doneHeading} tabIndex={-1}>{t('app.vocab.doneTitle')}</h2>
        {nextDueLabel && <p>{t('app.vocab.doneText', { date: nextDueLabel })}</p>}
      </div>}

    {queue.length > 0 && <section className="vocab-queue" aria-labelledby="vocab-queue-title">
      <h2 id="vocab-queue-title">{t('app.vocab.queueTitle')}</h2>
      <ol>{queue.map(({ card }, i) => <li key={card.id} aria-current={i === 0 ? 'step' : undefined}><code>{card.term}</code></li>)}</ol>
    </section>}

    <p className="vocab-help">{t('app.vocab.help')}</p>
  </section>;
}
