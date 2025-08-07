import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { io, Socket } from 'socket.io-client';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private socket: Socket;
  private apiUrl = environment.apiUrl;

  constructor() {
    this.socket = io(this.apiUrl, {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: Infinity,
    });
  }

  // Adjusted to include senderName
  sendMessage(
    senderId: number,
    receiverId: number,
    message: string,
    senderName: string
  ): void {
    this.socket.emit('sendMessage', {
      senderId,
      receiverId,
      message,
      senderName,
    });
  }

  onNewMessage(): Observable<any> {
    return new Observable((observer) => {
      this.socket.on('newMessage', (message) => {
        observer.next(message);
      });
    });
  }

  joinRoom(roomData: { senderId: number; receiverId: number }): void {
    this.socket.emit('joinRoom', roomData);
  }

  leaveRoom(room: string): void {
    this.socket.emit('leaveRoom', room);
  }

  getMessages(senderId: number, receiverId: number): Observable<any> {
    return new Observable((observer) => {
      this.socket.emit('getMessages', { senderId, receiverId });

      this.socket.on('messages', (messages) => {
        observer.next(messages);
      });

      // Clean up the subscription to avoid memory leaks
      return () => this.socket.off('messages');
    });
  }
}
