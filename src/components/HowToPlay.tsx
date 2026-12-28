import { Crown } from './Icons';

/** Pequeno diagrama 3×3: células realçadas e posições das coroas. */
function RuleDiagram({ lit, crowns, clash = false }: { lit: number[]; crowns: number[]; clash?: boolean }) {
  return <svg className={`rule-diagram ${clash ? 'clash' : ''}`} viewBox="0 0 66 66" aria-hidden="true">
    {Array.from({ length: 9 }, (_, index) => <rect key={index} className={lit.includes(index) ? 'lit' : ''} x={2 + (index % 3) * 21} y={2 + Math.floor(index / 3) * 21} width="20" height="20" rx="3"/>)}
    {crowns.map((index) => <circle key={index} cx={12 + (index % 3) * 21} cy={12 + Math.floor(index / 3) * 21} r="5"/>)}
  </svg>;
}

/** Guia completo, usado na página inicial e na janela "How to play". */
export function HowToPlay() {
  return <div className="howto">
    <p className="howto-goal">Place one crown in every row, column and coloured region. Each board has exactly one solution, and you can always reach it by logic alone.</p>

    <h3>The rules</h3>
    <ul className="rule-list">
      <li><RuleDiagram lit={[3, 4, 5, 1, 7]} crowns={[4]}/><div><b>One per row and column</b><p>Every row and every column holds exactly one crown.</p></div></li>
      <li><RuleDiagram lit={[0, 3, 6, 7]} crowns={[3]}/><div><b>One per region</b><p>Each coloured region holds exactly one crown too.</p></div></li>
      <li><RuleDiagram lit={[]} crowns={[0, 4]} clash/><div><b>No touching</b><p>Two crowns can never sit next to each other, not even at the corners.</p></div></li>
    </ul>

    <h3>Marking cells</h3>
    <ol className="tap-cycle">
      <li><span className="tap-tile region-2"/><span>Empty</span></li>
      <li><span className="tap-tile region-2">×</span><span>Tap once: an X, for “no crown here”</span></li>
      <li><span className="tap-tile region-2"><Crown/></span><span>Tap again: a crown</span></li>
    </ol>
    <p>A third tap clears the cell. Drag across several cells to mark them all with an X. Undo takes back your last move.</p>
    <p className="keyboard-help">On a computer, right-click places an X. Move with the arrow keys and press <kbd>X</kbd> for an X, <kbd>Q</kbd> for a crown, or <kbd>Enter</kbd> to cycle. <kbd>Ctrl/⌘ Z</kbd> undoes.</p>

    <h3>Where to start</h3>
    <ul className="howto-tips">
      <li><b>Look for the smallest region.</b> A region with a single cell must hold a crown, and a region with two or three cells leaves few choices.</li>
      <li><b>Cross out after every crown.</b> Once a crown is placed, the rest of its row, column and region is ruled out, and so is every cell touching it, corners included.</li>
      <li><b>Watch for regions that fit in one line.</b> If a region sits entirely inside one row or column, its crown uses up that line, so cross out the other regions' cells there.</li>
      <li><b>Use an X to think.</b> If a crown in a cell would leave another region with no free cell, that cell cannot be a crown.</li>
    </ul>

    <h3>When you are stuck</h3>
    <p>Hint starts with a nudge and gets more specific each time you ask, ending with a revealed crown. Hints are counted in your result. Cells that break a rule are outlined in red; you can turn that check off in Settings.</p>
  </div>;
}
