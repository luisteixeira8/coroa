import type { Difficulty } from '../types/puzzle';
import { Crown, CrownLogo } from './Icons';

interface HomePageProps {
  difficulty: Difficulty;
  completed: number;
  streak: number;
  bestStreak: number;
  hasGame: boolean;
  onDifficultyChange(value: Difficulty): void;
  onDaily(): void;
  onFree(): void;
  onChooseLevel(): void;
  onContinue(): void;
}

const difficultyLabel: Record<Difficulty, string> = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
const heroRegions = [0,0,1,1,2,2,0,3,3,1,2,2,4,3,3,1,5,2,4,4,3,5,5,2,4,0,0,5,1,1,4,4,0,5,5,1];
const heroCrowns = [0, 9, 17, 20, 28, 31];
const heroCrosses = [2, 7, 14, 23, 27, 34];

/** Pequeno diagrama 3×3: células realçadas e posições das coroas. */
function RuleDiagram({ lit, crowns, clash = false }: { lit: number[]; crowns: number[]; clash?: boolean }) {
  return <svg className={`rule-diagram ${clash ? 'clash' : ''}`} viewBox="0 0 66 66" aria-hidden="true">
    {Array.from({ length: 9 }, (_, index) => <rect key={index} className={lit.includes(index) ? 'lit' : ''} x={2 + (index % 3) * 21} y={2 + Math.floor(index / 3) * 21} width="20" height="20" rx="3"/>)}
    {crowns.map((index) => <circle key={index} cx={12 + (index % 3) * 21} cy={12 + Math.floor(index / 3) * 21} r="5"/>)}
  </svg>;
}

export function HomePage({ difficulty, completed, streak, bestStreak, hasGame, onDifficultyChange, onDaily, onFree, onChooseLevel, onContinue }: HomePageProps) {
  return <div className="home-page">
    <header className="home-nav">
      <div className="brand"><CrownLogo/><span>Coroa</span></div>
      <a href="#how-to-play" className="text-button">How to play</a>
    </header>
    <main>
      <section className="hero">
        <div className="hero-copy">
          <h1>Find the place for every crown.</h1>
          <p className="hero-description">One crown in every row, column and coloured region, and no two crowns touching. A new board every day, and 2,000 more whenever you want one.</p>
          <div className="hero-actions">
            <button className="primary hero-primary" onClick={onDaily}><Crown/><span><small>Today's challenge</small>Play now</span></button>
            {hasGame && <button className="secondary continue-button" onClick={onContinue}>Continue current level</button>}
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="mini-board">
            {heroRegions.map((region, index) => <span key={index} className={`region-${region}`}>{heroCrowns.includes(index) ? <Crown/> : heroCrosses.includes(index) ? '×' : ''}</span>)}
          </div>
        </div>
      </section>

      <section className="home-options" aria-label="Game modes">
        <article className="free-card">
          <div className="option-copy"><h2>Free play</h2><p>Pick a difficulty for a random board, or go through the levels in order.</p></div>
          <div className="segmented" role="group" aria-label="Difficulty">
            {(['easy', 'medium', 'hard'] as Difficulty[]).map((value) => <button key={value} className={difficulty === value ? 'active' : ''} aria-pressed={difficulty === value} onClick={() => onDifficultyChange(value)}>{difficultyLabel[value]}</button>)}
          </div>
          <div className="free-actions">
            <button className="primary" onClick={onFree}>Start a level</button>
            <button className="secondary" onClick={onChooseLevel}>Choose a level</button>
          </div>
        </article>
        <article className="home-stats-card">
          <h2>Your progress</h2>
          <dl>
            <div><dt>Day streak</dt><dd>{streak}</dd></div>
            <div><dt>Best streak</dt><dd>{bestStreak}</dd></div>
            <div><dt>Levels solved</dt><dd>{completed}</dd></div>
          </dl>
        </article>
      </section>

      <section id="how-to-play" className="home-rules">
        <h2>Three rules, one solution</h2>
        <ul>
          <li><RuleDiagram lit={[3, 4, 5, 1, 7]} crowns={[4]}/><div><b>One per row and column</b><p>Every row and every column holds exactly one crown.</p></div></li>
          <li><RuleDiagram lit={[0, 3, 6, 7]} crowns={[3]}/><div><b>One per region</b><p>Each coloured region holds exactly one crown too.</p></div></li>
          <li><RuleDiagram lit={[]} crowns={[0, 4]} clash/><div><b>No touching</b><p>Two crowns can never sit next to each other, not even at the corners.</p></div></li>
        </ul>
      </section>
    </main>
    <footer className="home-footer"><span><CrownLogo/> Coroa</span><p>Your progress stays on this device.</p></footer>
  </div>;
}
