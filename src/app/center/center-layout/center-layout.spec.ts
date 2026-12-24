import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CenterLayout } from './center-layout';

describe('CenterLayout', () => {
  let component: CenterLayout;
  let fixture: ComponentFixture<CenterLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CenterLayout],
    }).compileComponents();

    fixture = TestBed.createComponent(CenterLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
