import { Component, OnDestroy, OnInit } from '@angular/core';
import { EMPTY, Subscription, timer } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';

import { MessageService } from './message.service';

const INTERVALLE_MS = 5000;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {

  texte = '';
  erreur = false;

  private abonnement?: Subscription;

  constructor(private readonly messageService: MessageService) {}

  ngOnInit(): void {
    // Appelle l'API tout de suite, puis toutes les 5 secondes
    this.abonnement = timer(0, INTERVALLE_MS).pipe(
      switchMap(() => this.messageService.getMessage().pipe(
        // L'erreur est traitée ici pour que les appels suivants continuent
        catchError(() => {
          this.erreur = true;
          return EMPTY;
        })
      ))
    ).subscribe(message => {
      this.texte = message.texte;
      this.erreur = false;
    });
  }

  ngOnDestroy(): void {
    this.abonnement?.unsubscribe();
  }
}
