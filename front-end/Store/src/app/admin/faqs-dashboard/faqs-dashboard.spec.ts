import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FaqsDashboard } from './faqs-dashboard';

describe('FaqsDashboard', () => {
  let component: FaqsDashboard;
  let fixture: ComponentFixture<FaqsDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FaqsDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FaqsDashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
