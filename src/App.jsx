import { useState } from 'react';

// Componente Square: uma casa do tabuleiro
function Square({ value, onSquareClick, highlight }) {
  return (
    <button className={'square' + (highlight ? ' win' : '')} onClick={onSquareClick}>
      {value}
    </button>
  );
}

// Componente Board: tabuleiro com nove posições
function Board({ xIsNext, squares, onPlay }) {
  const result = calculateWinner(squares);
  const winner = result?.winner;
  const line = result?.line ?? [];
  const isDraw = !winner && squares.every(Boolean);

  function handleClick(i) {
    // Impede jogada em posição ocupada ou após o fim do jogo
    if (squares[i] || winner) return;
    const next = squares.slice();
    next[i] = xIsNext ? 'X' : 'O';
    onPlay(next);
  }

  let status;
  if (winner) status = 'Vencedor: ' + winner;
  else if (isDraw) status = 'Empate!';
  else status = 'Próximo jogador: ' + (xIsNext ? 'X' : 'O');

  return (
    <>
      <div className="status">{status}</div>
      {[0, 3, 6].map((start) => (
        <div className="board-row" key={start}>
          {[0, 1, 2].map((offset) => {
            const i = start + offset;
            return (
              <Square
                key={i}
                value={squares[i]}
                highlight={line.includes(i)}
                onSquareClick={() => handleClick(i)}
              />
            );
          })}
        </div>
      ))}
    </>
  );
}

// Componente Game: controla histórico, jogador atual e reinício
export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(move) {
    setCurrentMove(move);
  }

  function restart() {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
  }

  const moves = history.map((_, move) => (
    <li key={move}>
      <button onClick={() => jumpTo(move)}>
        {move > 0 ? 'Ir para a jogada #' + move : 'Ir para o início do jogo'}
      </button>
    </li>
  ));

  return (
    <div className="game">
      <h1>Tic-Tac-Toe</h1>
      <div className="game-area">
        <div className="game-board">
          <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
          <button className="restart" onClick={restart}>Reiniciar jogo</button>
        </div>
        <div className="game-info">
          <h2>Histórico</h2>
          <ol>{moves}</ol>
        </div>
      </div>
    </div>
  );
}

// Retorna { winner, line } ou null
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];
  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
}
