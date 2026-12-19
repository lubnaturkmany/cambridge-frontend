import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageTrainers } from './manage-trainers';

describe('ManageTrainers', () => {
  let component: ManageTrainers;
  let fixture: ComponentFixture<ManageTrainers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageTrainers],
    }).compileComponents();

    fixture = TestBed.createComponent(ManageTrainers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
