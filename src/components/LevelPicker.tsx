import { useEffect, useMemo, useState } from 'react';
import { loadManifest } from '../puzzles/loader';
import type { Difficulty } from '../types/puzzle';
import { Icon } from './Icons';

interface Props {
  initialDifficulty: Difficulty;
  currentId?: string;
  completedIds: ReadonlySet<string>;
  startedIds: ReadonlySet<string>;
  onPick(id: string): void;
}

const PAGE = 100;
const order: Difficulty[] = ['easy', 'medium', 'hard'];
const label: Record<Difficulty, string> = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };

export function LevelPicker({ initialDifficulty, currentId, completedIds, startedIds, onPick }: Props) {
  const [ids, setIds] = useState<Record<Difficulty, string[]> | null>(null);
  const [error, setError] = useState('');
  const [difficulty, setDifficulty] = useState(initialDifficulty);
  const [page, setPage] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    loadManifest().then((manifest) => {
      if (!active) return;
      const next: Record<Difficulty, string[]> = { easy: [], medium: [], hard: [] };
      for (const block of manifest.blocks) next[block.difficulty].push(...block.ids);
      setIds(next);
    }).catch(() => { if (active) setError('The level list could not be loaded. Check your connection and open this list again.'); });
    return () => { active = false; };
  }, []);

  const list = useMemo(() => ids?.[difficulty] ?? [], [ids, difficulty]);
  const solved = useMemo(() => list.filter((id) => completedIds.has(id)).length, [list, completedIds]);
  const pages = Math.max(1, Math.ceil(list.length / PAGE));
  // Abre na página do nível atual ou, na falta dele, na do primeiro nível por resolver.
  const defaultPage = useMemo(() => {
    const anchor = list.indexOf(currentId ?? '');
    const firstOpen = list.findIndex((id) => !completedIds.has(id));
    return Math.floor(Math.max(0, anchor >= 0 ? anchor : firstOpen) / PAGE);
  }, [list, currentId, completedIds]);
  const shown = Math.min(page ?? defaultPage, pages - 1);

  if (error) return <p className="picker-note">{error}</p>;
  if (!ids) return <p className="picker-note" role="status">Loading levels…</p>;

  return <div className="level-picker">
    <div className="segmented" role="group" aria-label="Difficulty">
      {order.map((value) => <button key={value} className={difficulty === value ? 'active' : ''} aria-pressed={difficulty === value} onClick={() => { setDifficulty(value); setPage(null); }}>{label[value]}</button>)}
    </div>
    <div className="picker-progress">
      <span><b>{solved}</b> of {list.length} solved</span>
      <span className="progress-track" aria-hidden="true"><span style={{ width: `${list.length ? (solved / list.length) * 100 : 0}%` }}/></span>
    </div>
    {pages > 1 && <div className="page-chips" role="group" aria-label="Level range">
      {Array.from({ length: pages }, (_, index) => <button key={index} className={shown === index ? 'active' : ''} aria-pressed={shown === index} onClick={() => setPage(index)}>{index * PAGE + 1}–{Math.min(list.length, (index + 1) * PAGE)}</button>)}
    </div>}
    <div className="level-grid">
      {list.slice(shown * PAGE, (shown + 1) * PAGE).map((id, offset) => {
        const number = shown * PAGE + offset + 1;
        const done = completedIds.has(id); const started = !done && startedIds.has(id);
        const state = done ? 'solved' : started ? 'in progress' : 'not started';
        return <button key={id} className={['level-tile', done && 'done', started && 'started', id === currentId && 'current'].filter(Boolean).join(' ')} aria-label={`${label[difficulty]} level ${number}, ${state}`} onClick={() => onPick(id)}>
          {number}{done && <Icon name="check"/>}
        </button>;
      })}
    </div>
  </div>;
}
