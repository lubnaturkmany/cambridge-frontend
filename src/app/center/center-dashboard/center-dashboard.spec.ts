import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CenterDashboard } from './center-dashboard';

describe('CenterDashboard', () => {
  let component: CenterDashboard;
  let fixture: ComponentFixture<CenterDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CenterDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(CenterDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
