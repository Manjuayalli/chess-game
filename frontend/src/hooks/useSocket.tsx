import { useEffect, useState } from 'react';
const WS_URL = 'ws://localhost:8080'; // Replace with your WebSocket server URL
export const useSocket = () => {
// This is a placeholder for the useSocket hook implementation
const [socket, setSocket] = useState<WebSocket | null>(null);
   useEffect(()=>{
    const newSocket = new WebSocket(WS_URL); // Replace with your WebSocket server URL
    setSocket(newSocket);

    newSocket.onopen = () => {
      // This function is called when the WebSocket connection is established
      setSocket(newSocket);
      console.log('WebSocket connection established');
    };

    newSocket.onclose = () => {
      console.log('WebSocket connection closed');
      setSocket(null);
    };

    newSocket.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    return () => {
      newSocket.close();
    };

   },[]);

return socket;
}