import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SymbolCard } from './symbol-card';

describe('SymbolCard', () => {
  let component: SymbolCard;
  let fixture: ComponentFixture<SymbolCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SymbolCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SymbolCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
