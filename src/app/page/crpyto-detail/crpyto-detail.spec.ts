import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrpytoDetail } from './crpyto-detail';

describe('CrpytoDetail', () => {
  let component: CrpytoDetail;
  let fixture: ComponentFixture<CrpytoDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrpytoDetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrpytoDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
