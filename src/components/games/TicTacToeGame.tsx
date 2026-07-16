import React, { useState, useEffect } from 'react';
import { RefreshCw, Gamepad2, User } from 'lucide-react';
import { UserType } from '../../types';

interface TicTacToeGameProps {
  currentUser: UserType;
  ws: WebSocket | null;
  partnerOnline: boolean;
  onExit: () => void;
}

export default function TicTacToeGame({ currentUser, ws, partnerOnline, onExit }: TicTacToeGameProps) {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true); // X is creator, O is joiner or Cupid Bot
  const [playWithCupid, setPlayWithCupid] = useState(true);

  const checkWinner = (squares: (string | null)[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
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
        if (data.type === 'state_changed' && data.gameId === 'tictactoe' && data.state) {
          setBoard(data.state.board);
          setIsXNext(data.state.isXNext);
          setPlayWithCupid(data.state.playWithCupid);
        }
      } catch (e) {
        console.error(e);
      }
    };

    ws.addEventListener('message', handleMessage);
    ws.send(JSON.stringify({ type: 'get_state', gameId: 'tictactoe' }));

    return () => {
      ws.removeEventListener('message', handleMessage);
    };
  }, [ws]);

  const sendState = (newBoard: (string | null)[], nextX: boolean, cupid: boolean) => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'update_state',
        gameId: 'tictactoe',
        state: { board: newBoard, isXNext: nextX, playWithCupid: cupid }
      }));
    }
  };

  const handleCellClick = (index: number) => {
    if (board[index] || checkWinner(board)) return;

    // In online mode (no cupid), enforce turns: Hamza is X, Anne is O (or vice-versa)
    if (partnerOnline && !playWithCupid) {
      const mySymbol = currentUser === 'hamza' ? 'X' : 'O';
      const currentTurnSymbol = isXNext ? 'X' : 'O';
      if (mySymbol !== currentTurnSymbol) return; // Not your turn!
    }

    const nextSymbol = isXNext ? 'X' : 'O';
    const nextBoard = [...board];
    nextBoard[index] = nextSymbol;
    setBoard(nextBoard);

    const winner = checkWinner(nextBoard);
    if (winner) {
      sendState(nextBoard, !isXNext, playWithCupid);
      return;
    }

    if (playWithCupid && isXNext) {
      setIsXNext(false);
      // Wait for Cupid bot to move
      setTimeout(() => {
        const emptyIndices = nextBoard.reduce<number[]>((acc, cell, idx) => {
          if (cell === null) acc.push(idx);
          return acc;
        }, []);

        if (emptyIndices.length > 0) {
          const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
          nextBoard[randomIndex] = 'O';
          setBoard(nextBoard);
        }
        setIsXNext(true);
        sendState(nextBoard, true, true);
      }, 500);
    } else {
      setIsXNext(!isXNext);
      sendState(nextBoard, !isXNext, playWithCupid);
    }
  };

  const resetTicTacToe = () => {
    const nextBoard = Array(9).fill(null);
    setBoard(nextBoard);
    setIsXNext(true);
    sendState(nextBoard, true, playWithCupid);
  };

  const winner = checkWinner(board);
  const isDraw = !winner && board.every((cell) => cell !== null);

  return (
    <div className="space-y-6 text-center">
      <div>
        <h3 className="font-display font-bold text-2xl text-gold">Cupid’s Tic-Tac-Toe</h3>
        <p className="text-xs text-gray-400 mt-1">
          {winner
            ? `Winner: ${winner === 'X' ? 'Hamza (X) 🎉' : 'Anne (O) 🎉'}`
            : isDraw
            ? 'It is a draw! 🤝'
            : partnerOnline && !playWithCupid
            ? `Active Turn: ${isXNext ? 'HAMZA (X)' : 'ANNE (O)'}`
            : `Active Turn: ${isXNext ? currentUser.toUpperCase() : 'CUPID Bot'}`}
        </p>
      </div>

      {/* Bot Selector Toggle */}
      <div className="flex justify-center gap-4 text-xs font-mono">
        <button
          onClick={() => {
            setPlayWithCupid(true);
            resetTicTacToe();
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
            resetTicTacToe();
          }}
          className={`px-3 py-1.5 rounded-lg border cursor-pointer ${
            !playWithCupid ? 'bg-gold/10 text-gold border-gold/30' : 'text-gray-400 border-white/10'
          }`}
        >
          Pass & Play / Online Sync
        </button>
      </div>

      {/* Tic Tac Toe Grid Board */}
      <div className="grid grid-cols-3 gap-3 w-64 h-64 mx-auto">
        {board.map((cell, i) => (
          <button
            key={i}
            onClick={() => handleCellClick(i)}
            className="w-full h-full bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center font-display text-3xl font-bold text-white hover:bg-gold/5 transition-all cursor-pointer"
          >
            {cell === 'X' && <span className="text-gold">X</span>}
            {cell === 'O' && <span className="text-pink-soft text-2xl">O</span>}
          </button>
        ))}
      </div>

      <div className="flex justify-center pt-2">
        <button
          onClick={resetTicTacToe}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 text-xs text-white border border-white/10 hover:bg-white/10 transition-all cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Restart Board
        </button>
      </div>
    </div>
  );
}
