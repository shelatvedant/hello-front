import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { discardPeriodicTasks, fakeAsync, TestBed, tick } from '@angular/core/testing';

import { AppComponent } from './app.component';

describe('AppComponent', () => {
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [AppComponent]
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  it('affiche le message puis sa nouvelle valeur 5 secondes après', fakeAsync(() => {
    const fixture = TestBed.createComponent(AppComponent);
    const titre = () => fixture.nativeElement.querySelector('h1').textContent;

    fixture.detectChanges();
    tick(0);
    http.expectOne('/api/message').flush({ texte: 'Hello Java' });
    fixture.detectChanges();
    expect(titre()).toBe('Hello Java');

    tick(5000);
    http.expectOne('/api/message').flush({ texte: 'Hello Titi' });
    fixture.detectChanges();
    expect(titre()).toBe('Hello Titi');

    discardPeriodicTasks();
  }));

  it('signale une erreur puis se rétablit', fakeAsync(() => {
    const fixture = TestBed.createComponent(AppComponent);
    const erreur = () => fixture.nativeElement.querySelector('.erreur');

    fixture.detectChanges();
    tick(0);
    http.expectOne('/api/message').flush(null, { status: 500, statusText: 'Erreur' });
    fixture.detectChanges();
    expect(erreur()).not.toBeNull();

    tick(5000);
    http.expectOne('/api/message').flush({ texte: 'Hello Java' });
    fixture.detectChanges();
    expect(erreur()).toBeNull();

    discardPeriodicTasks();
  }));
});
