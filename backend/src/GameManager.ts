import WebSocket from "ws";
import { Game } from "./Game";
import { INIT_GAME, MOVE } from "./constants/message";
// import { Game } from "./Game"; // Uncomment and adjust if you have a Game class

export class GameManager {
  private games: Game[]; // Replace 'any' with 'Game' if you have a Game class
  private pendingUser: any ;
  private users: WebSocket[] | any;

  constructor() {
    this.games = [];
    this.pendingUser = null;
    this.users = [];
  }

  addUser(socket: WebSocket) {
    this.users.push(socket);
    this.addHandler(socket)
  }

  removeUser(socket: WebSocket) {

  }

  private addHandler(socket: WebSocket) {
    socket.on("message",(data) => {
      const message = JSON.parse(data.toString());
      if(message.type === INIT_GAME){
        if(this.pendingUser){
         const game = new Game(this.pendingUser, socket)
          this.games.push(game);
          this.pendingUser = null;
        }else{
          this.pendingUser = socket;
        }
      }

      if(message.type === MOVE){
        const game = this.games.find(game => game.player1 === socket || game.player2 ===socket);
        if(game){
          console.log(message.move,"message.move")
          game.makeMove(socket, message.payload.move);
        }
      }
    })
  }
}