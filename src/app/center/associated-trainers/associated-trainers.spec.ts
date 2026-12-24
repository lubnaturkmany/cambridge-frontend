import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssociatedTrainers } from './associated-trainers';

describe('AssociatedTrainers', () => {
  let component: AssociatedTrainers;
  let fixture: ComponentFixture<AssociatedTrainers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssociatedTrainers],
    }).compileComponents();

    fixture = TestBed.createComponent(AssociatedTrainers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
