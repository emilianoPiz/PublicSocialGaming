import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { ChatService } from '../../services/chat.service';
import { AuthService } from '../../services/AuthService';
import { FormsModule } from '@angular/forms';
import { CommonModule, NgFor } from '@angular/common';
import { FriendsComponent } from '../friends.component';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css'],
  standalone: true,
  imports: [FormsModule, NgFor, CommonModule, FriendsComponent],
})
export class ChatComponent implements OnInit, OnDestroy {
  user: any = this.Auth.getUser();
  messages: any[] = [];
  newMessage: string = '';
  senderId: number = this.user.id;
  senderName: string = this.user.name;
  receiverId!: number;
  receiverName!: string;
  messageSubscription!: Subscription;

  constructor(
    private chatService: ChatService,
    private Auth: AuthService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.receiverId = +params['friendId'];
      this.receiverName = params['friendName'];
      this.loadMessages();
      this.joinChatRoom();
    });

    this.messageSubscription = this.chatService
      .onNewMessage()
      .subscribe((message) => {
        this.messages.push(message);
      });
  }

  ngOnDestroy(): void {
    if (this.messageSubscription) {
      this.messageSubscription.unsubscribe();
    }
    this.chatService.leaveRoom(`${this.senderId}-${this.receiverId}`);
  }
  loadMessages(): void {
    this.chatService
      .getMessages(this.senderId, this.receiverId)
      .subscribe((messages) => {
        this.messages = messages;
      });
  }

  joinChatRoom(): void {
    const roomData = { senderId: this.senderId, receiverId: this.receiverId };
    this.chatService.joinRoom(roomData);
  }
  sendMessage(): void {
    if (this.newMessage.trim()) {
      this.chatService.sendMessage(
        this.senderId,
        this.receiverId,
        this.newMessage,
        this.senderName
      );
      this.newMessage = '';
    }
  }

  trackById(index: number, message: any): number {
    return message.id;
  }
}
