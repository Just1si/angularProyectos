import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DbzAddPJComponent } from './dbz-add-pj.component';

describe('DbzAddPJComponent', () => {
  let component: DbzAddPJComponent;
  let fixture: ComponentFixture<DbzAddPJComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DbzAddPJComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DbzAddPJComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
