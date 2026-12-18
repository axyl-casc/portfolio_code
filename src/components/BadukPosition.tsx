import { useState } from 'react';

// Sample game, in play order. Go coordinates skip I and count rows from the bottom.
const stones = ['B3', 'C3', 'C4', 'G7', 'D3', 'G3'];
const columns = 'ABCDEFGHJ';
const moves = {
  Start: 'Black to play. Select a move to see what changes, then choose Start to reset the board.',
  E7: 'KataGo’s first choice puts pressure on the top side. To see the payoff, you have to read ahead through White’s reply at E6 and Black’s follow-up at D6.',
  C2: 'Black fills the last open point next to C3. The white stone has no liberties left, so it comes off the board.',
  D4: 'Black joins C4 and D3 into one group. White can still play at C2 to extend the stone at C3.'
};
type Choice = keyof typeof moves;
const choices = Object.keys(moves) as Choice[];

function point(vertex: string) {
  return { cx: 30 + 30 * columns.indexOf(vertex[0]), cy: 300 - 30 * Number(vertex[1]) };
}

export function BadukPosition() {
  const [choice, setChoice] = useState<Choice>('Start');
  const placed = choice === 'Start' ? stones : [...stones, choice];

  return (
    <div className="grid items-center gap-5 sm:grid-cols-[minmax(13rem,19rem)_1fr] sm:gap-8">
      <svg
        viewBox="0 0 300 300"
        role="img"
        aria-label={`9 by 9 Go board. Black at B3, C4 and D3. White at C3, G7 and G3. ${
          choice === 'Start' ? 'Compare E7, C2 and D4.' : `Black plays ${choice}.`
        } ${choice === 'C2' ? 'White at C3 is captured.' : ''}`}
        className="mx-auto w-full max-w-[19rem] rounded-xl bg-[#ebbd7d] shadow-inner"
      >
        {Array.from(columns, (column, index) => {
          const offset = 30 * (index + 1);
          return (
            <g key={column} fill="#56391e" fontSize="12" textAnchor="middle">
              <path d={`M30 ${offset}h240 M${offset} 30v240`} stroke="#75502b" />
              <text x={offset} y="291">{column}</text>
              <text x="12" y={offset + 4}>{9 - index}</text>
            </g>
          );
        })}
        {['C7', 'E5', 'G7', 'C3', 'G3'].map((vertex) => (
          <circle key={vertex} {...point(vertex)} r="3" fill="#56391e" />
        ))}
        {placed.map((vertex, index) => {
          if (choice === 'C2' && vertex === 'C3') return null;
          return (
            <circle
              key={vertex}
              {...point(vertex)}
              r="13.6"
              fill={index % 2 ? '#fffdf5' : '#19202c'}
              stroke={vertex === choice ? '#04756d' : '#3c2b1b'}
              strokeWidth={vertex === choice ? 3 : 0.8}
            />
          );
        })}
        {choices.slice(1).map((move) => {
          if (choice !== 'Start' && choice !== move) return null;
          const { cx, cy } = point(move);
          return (
            <g key={move}>
              {choice === 'Start' && <circle cx={cx} cy={cy} r="13" fill="#09645e" />}
              <text x={cx} y={cy + 4} textAnchor="middle" fontSize="12" fontWeight="bold" fill="white">
                {move}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="space-y-3 text-sm leading-relaxed sm:text-base">
        <p>
          <strong>KataGo chose E7</strong> in this 9×9 example. My Python engine adds up the
          weights of the patterns matching each legal move. Before search, the capture at{' '}
          <strong>C2</strong> scored 4.39, ahead of the connection at <strong>D4</strong> with 2.12.
        </p>
        <p>
          I’d teach C2 first. The white stone at C3 has just one open neighbor. A beginner can
          see why filling it captures the stone, while E7 takes several moves to explain.
        </p>
        <div role="group" aria-label="Compare Black’s moves" className="flex flex-wrap gap-2">
          {choices.map((move) => (
            <button
              type="button"
              key={move}
              className={`btn btn-sm rounded-full ${choice === move ? 'btn-primary' : 'btn-outline'}`}
              aria-pressed={choice === move}
              onClick={() => setChoice(move)}
            >
              {move}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="min-h-14 text-sm text-base-content/80">{moves[choice]}</p>
        <details className="text-sm text-base-content/80">
          <summary className="cursor-pointer font-semibold text-primary">How I compared the moves</summary>
          <p className="mt-2">
            I played B3, C3, C4, G7, D3 and G3 under Chinese rules with 7.5 komi.
            I ran KataGo 1.18.1 with the b6c96 network and a 256-visit setting.
            The two scores come from Aletheia’s rules. C2 gets credit both for capturing
            a stone and for taking away White’s escape route.
          </p>
        </details>
      </div>
    </div>
  );
}
