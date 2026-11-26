import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Heroe } from './heroe.component';

describe('Heroe', () => {
  let component: Heroe;
  let fixture: ComponentFixture<Heroe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Heroe],
    }).compileComponents();

    fixture = TestBed.createComponent(Heroe);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});