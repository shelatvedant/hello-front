import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Message } from './message';

@Injectable({ providedIn: 'root' })
export class MessageService {

  constructor(private readonly http: HttpClient) {}

  getMessage(): Observable<Message> {
    return this.http.get<Message>('/api/message');
  }
}
