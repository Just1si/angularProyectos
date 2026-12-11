import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddVideojuego } from './add-videojuego';

describe('AddVideojuego', () => {
  let component: AddVideojuego;
  let fixture: ComponentFixture<AddVideojuego>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddVideojuego],
    }).compileComponents();

    fixture = TestBed.createComponent(AddVideojuego);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
