import { useEffect,useState } from "react";
import { Button } from "../components/Button";
import { ChessBoard } from "../components/ChessBoard";
import { useSocket } from "../hooks/useSocket";
import { Chess } from "chess.js";
export const  Game = () =>{

  const [chess, setChess] = useState(new Chess());
  const [board, setBoard] = useState(chess.board());
  const socket = useSocket();
  const INIT_GAME = "init_game";
 const MOVE = "move";
 const GAME_OVER = "Game is over";
  
  // Handle incoming messages from the WebSocket

useEffect(() => {
    if (!socket) {
      return;
    }
    socket.onmessage = (event) => {
      const message = JSON.parse(event.data);
      console.log("Received message:", message);
    switch (message.type) {
        case INIT_GAME:
          setBoard(chess.board());
          console.log("Game initialized:", message.payload);
          break;
        case MOVE:
          { const move = message.payload;
          chess.move(move);
          setBoard(chess.board());

          console.log("Move made:", message.payload);
          break; }
        case GAME_OVER:
          console.log("Game over:", message.payload);
          break;  
    };
  }
}, [socket]);

if (!socket) {
  return <div>Connecting to the game...</div>;
}
  
  return (
    <div className="justify-center flex">
      <div className="pt-8 max-w-screen-lg w-full">
        <div className="grid grid-cols-6 gap-4 w-full">
          <div className="col-span-4 w-full flex justify-center items-center">
            <ChessBoard chess = {chess} socket ={socket}  board={board} />
          </div>
          <div className="col-span-2 bg-slate-900 w-full flex justify-center">
            <div className="pt-8">
            <Button onClick={() => socket?.send(JSON.stringify({
              type: INIT_GAME,
              payload: {}
            })) } />
          </div>
          </div>
        </div>

      </div>
      
    </div>
  );
}