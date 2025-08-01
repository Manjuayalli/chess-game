import type { PieceSymbol, Square,Color } from "chess.js"
import { useState } from "react";
export const ChessBoard = ({board,socket,setBoard }:{
  setBoard: any;
  board: ({
    square : Square;
    type: PieceSymbol;
    colour: Color;
  } | null)[][];
  socket: WebSocket | null;
}) => {
  const [from, setFrom] = useState<Square | null >(null);
  const [to, setTo] = useState<Square  | null>(null);
  
  return<div className="text-white-200">
     {board.map((row,i) =>{
      return (
        <div key={i} className="flex"> 
          {row.map((cell, j) => {
            const square = String.fromCharCode(97 + (j % 8)) + "" + (8 - i);
            console.log("Square:", square, "Cell:", cell);
            return (
              <div
                key={square}
                className={`w-12 h-12 flex items-center justify-center border ${
                  (i + j) % 2 === 0 ? "bg-gray-200" : "bg-gray-400"
                }`}
                onClick={() => {
                  if (from && to) {
                    socket?.send(
                      JSON.stringify({
                        type: "move",
                        payload: { from, to: square },
                      })
                    );
                    setFrom(null);
                    setTo(null);
                  } else if (!from) {
                    setFrom(square);
                  } else {
                    setTo(square);
                  }
                }}
              >
                {cell ? (
                  <span className={`text-${cell.colour}`}>
                    {cell.type.toUpperCase()}
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
      );
     })}                     
  </div>    
 
}