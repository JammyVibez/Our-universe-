import React, { useState, useEffect } from 'react';
import { RefreshCw, ArrowDown } from 'lucide-react';
import { UserType } from '../../types';

interface ConnectFourGameProps {
  currentUser: UserType;
  ws: WebSocket | null;
  partnerOnline: boolean;
  onExit: () => void;
}

const ROWS = 6;
const COLS = 7;

export default function ConnectFourGame({ currentUser, ws, partnerOnline, onExit }: ConnectFourGameProps) {
  // null = empty, 'X' = Hamza/Red, 'O' = Anne/Yellow
  const [board, setBoard] = useState<(string | null)[][]>(
    Array(ROWS).fill(null).map(() => Array(COLS).fill(null))
  );
  const [isRedNext, setIsRedNext] = useState(true); // Red/X goes first (Hamza), Yellow/O is second (Anne)
  const [playWithCupid, setPlayWithCupid] = useState(true);

  // Checks for win in connect 4
  const checkWin = (grid: (string | null)[][]) => {
    // horizontal
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS - 3; c++) {
        const val = grid[r][c];
        if (val && val === grid[r][c+1] && val === grid[r][c+2] && val === grid[r][c+3]) {
          return val;
        }
      }
    }
    // vertical
    for (let r = 0; r < ROWS - 3; r++) {
      for (let c = 0; c < COLS; c++) {
        const val = grid[r][c];
        if (val && val === grid[r+1][c] && val === grid[r+2][c] && val === grid[r+3][c]) {
          return val;
        }
      }
    }
    // diagonal down-right
    for (let r = 0; r < ROWS - 3; r++) {
      for (let c = 0; c < COLS - 3; c++) {
        const val = grid[r][c];
        if (val && val === grid[r+1][c+1] && val === grid[r+2][c+2] && val === grid[r+3][c+3]) {
          return val;
        }
      }
    }
    // diagonal up-right
    for (let r = 3; r < ROWS; r++) {
      for (let c = 0; c < COLS - 3; c++) {
        const val = grid[r][c];
        if (val && val === grid[r-1][c+1] && val === grid[r-2][c+2] && val === grid[r-3][c+3]) {
          return val;
        }
      }
    }
    return null;
  };

  // Sync state with partner
  useEffect(() => {
    if (!ws) return;

    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'state_changed' && data.gameId === 'connectfour' && data.state) {
          setBoard(data.state.board);
          setIsRedNext(data.state.isRedNext);
          setPlayWithCupid(data.state.playWithCupid);
        }
      } catch (e) {
        console.error(e);
      }
    };

    ws.addEventListener('message', handleMessage);
    ws.send(JSON.stringify({ type: 'get_state', gameId: 'connectfour' }));

    return () => {
      ws.removeEventListener('message', handleMessage);
    };
  }, [ws]);

  const sendState = (newBoard: (string | null)[][], nextRed: boolean, cupid: boolean) => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'update_state',
        gameId: 'connectfour',
        state: { board: newBoard, isRedNext: nextRed, playWithCupid: cupid }
      }));
    }
  };

  const handleDrop = (colIndex: number) => {
    if (checkWin(board)) return;

    // Enforce turns in Online Multiplayer (no cupid)
    if (partnerOnline && !playWithCupid) {
      const mySymbol = currentUser === 'hamza' ? 'X' : 'O';
      const activeSymbol = isRedNext ? 'X' : 'O';
      if (mySymbol !== activeSymbol) return; // Not your turn!
    }

    // Find the bottom-most empty row in the column
    let targetRow = -1;
    for (let r = ROWS - 1; r >= 0; r--) {
      if (board[r][colIndex] === null) {
        targetRow = r;
        break;
      }
    }

    if (targetRow === -1) return; // Column is full!

    const nextBoard = board.map((row) => [...row]);
    const mySymbol = isRedNext ? 'X' : 'O';
    nextBoard[targetRow][colIndex] = mySymbol;
    setBoard(nextBoard);

    const winner = checkWin(nextBoard);
    if (winner) {
      sendState(nextBoard, !isRedNext, playWithCupid);
      return;
    }

    if (playWithCupid && isRedNext) {
      setIsRedNext(false);
      // Wait for Cupid bot to take a turn
      setTimeout(() => {
        // Find columns that are not full
        const validCols: number[] = [];
        for (let c = 0; c < COLS; c++) {
          if (nextBoard[0][c] === null) {
            validCols.push(c);
          }
        }

        if (validCols.length > 0) {
          // Choose a random column
          const chosenCol = validCols[Math.floor(Math.random() * validCols.length)];
          let botRow = -1;
          for (let r = ROWS - 1; r >= 0; r--) {
            if (nextBoard[r][chosenCol] === null) {
              botRow = r;
              break;
            }
          }
          if (botRow !== -1) {
            nextBoard[botRow][chosenCol] = 'O';
            setBoard(nextBoard);
          }
        }
        setIsRedNext(true);
        sendState(nextBoard, true, true);
      }, 500);
    } else {
      setIsRedNext(!isRedNext);
      sendState(nextBoard, !isRedNext, playWithCupid);
    }
  };

  const resetGame = () => {
    const emptyBoard = Array(ROWS).fill(null).map(() => Array(COLS).fill(null));
    setBoard(emptyBoard);
    setIsRedNext(true);
    sendState(emptyBoard, true, playWithCupid);
  };

  const winner = checkWin(board);
  const isBoardFull = board.every((row) => row.every((cell) => cell !== null));

  return (
    <div className="space-y-6 text-center">
      <div>
        <h3 className="font-display font-bold text-2xl text-gold">Cupid’s Connect Four</h3>
        <p className="text-xs text-gray-400 mt-1">
          {winner
            ? `Winner: ${winner === 'X' ? 'Hamza (Gold) 🎉' : 'Anne (Pink) 🎉'}`
            : isBoardFull
            ? 'It is a draw! 🤝'
            : partnerOnline && !playWithCupid
            ? `Active Turn: ${isRedNext ? 'HAMZA (Gold)' : 'ANNE (Pink)'}`
            : `Active Turn: ${isRedNext ? currentUser.toUpperCase() : 'CUPID Bot'}`}
        </p>
      </div>

      <div className="flex justify-center gap-4 text-xs font-mono">
        <button
          onClick={() => {
            setPlayWithCupid(true);
            resetGame();
          }}
          className={`px-3 py-1.5 rounded-lg border cursor-pointer ${
            playWithCupid ? 'bg-gold/10 text-gold border-gold/30' : 'text-gray-400 border-white/10'
          }`}
        >
          VS Smart Cupid Bot
        </button>
        <button
          onClick={() => {
            setPlayWithCupid(false);
            resetGame();
          }}
          className={`px-3 py-1.5 rounded-lg border cursor-pointer ${
            !playWithCupid ? 'bg-gold/10 text-gold border-gold/30' : 'text-gray-400 border-white/10'
          }`}
        >
          Pass & Play / Online Sync
        </button>
      </div>

      {/* Column drops arrows indicators */}
      <div className="grid grid-cols-7 gap-2 max-w-sm mx-auto">
        {Array(COLS).fill(null).map((_, cIdx) => (
          <button
            key={cIdx}
            onClick={() => handleDrop(cIdx)}
            disabled={board[0][cIdx] !== null || !!winner || (partnerOnline && !playWithCupid && (isRedNext ? 'X' : 'O') !== (currentUser === 'hamza' ? 'X' : 'O'))}
            className="h-8 bg-white/5 border border-white/5 rounded-lg flex items-center justify-center hover:bg-gold/10 hover:border-gold/30 text-gray-500 hover:text-gold transition-colors cursor-pointer"
          >
            <ArrowDown className="w-4 h-4" />
          </button>
        ))}
      </div>

      {/* Connect Four Grid */}
      <div className="bg-blue-950/20 border-4 border-blue-900/40 rounded-3xl p-4 max-w-sm mx-auto shadow-2xl">
        <div className="grid grid-cols-7 gap-2">
          {board.map((row, rIdx) =>
            row.map((cell, cIdx) => {
              let cellBg = 'bg-dark-bg border border-white/5';
              if (cell === 'X') {
                cellBg = 'bg-gradient-to-tr from-amber-500 to-gold shadow-lg shadow-gold/20';
              } else if (cell === 'O') {
                cellBg = 'bg-gradient-to-tr from-pink-500 to-pink-soft shadow-lg shadow-pink-500/20';
              }

              return (
                <div
                  key={`${rIdx}-${cIdx}`}
                  className={`aspect-square rounded-full transition-all duration-300 ${cellBg}`}
                />
              );
            })
          )}
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={resetGame}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 text-xs text-white border border-white/10 hover:bg-white/10 transition-all cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Restart Board
        </button>
      </div>
    </div>
  );
}
