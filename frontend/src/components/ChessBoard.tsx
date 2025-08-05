import type { PieceSymbol, Square, Color } from "chess.js";
import { useState } from "react";

export const ChessBoard = ({ chess,setBoard, socket,board }: {
  chess: any;
  setBoard: any;
  board: ({
    square: Square;
    type: PieceSymbol;
    color: Color;
  } | null)[][];
  socket: WebSocket | null;
}) => {
  const [from, setFrom] = useState<Square | null>(null);

  return (
    <div className="text-white-200">
      <div className="flex justify-center">
        <div className="grid grid-cols-8 gap-1">
          {board.map((row, rowIndex) => (
            row.map((square, colIndex) => (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`w-16 h-16 flex items-center justify-center ${((rowIndex + colIndex) % 2 === 0) ? 'bg-gray-200' : 'bg-gray-400'}`}
                onClick={() => {
                  if (from) {
                    const move = { from, to: square?.square };
                    socket?.send(JSON.stringify({ type: "move", payload: { move } }));
                    setFrom(null);
                  } else if (square) {
                    setFrom(square.square);
                  }
                }}
              >
                {square ? (
                  <span className={`text-${square.color}`}>
                    {square.type}
                  </span>
                ) : null}
              </div>
            ))
          ))}
        </div>
      </div>
    </div>
  );
};
