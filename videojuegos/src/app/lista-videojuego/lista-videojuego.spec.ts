import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListaVideojuego } from './lista-videojuego';

describe('ListaVideojuego', () => {
  let component: ListaVideojuego;
  let fixture: ComponentFixture<ListaVideojuego>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaVideojuego],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaVideojuego);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
