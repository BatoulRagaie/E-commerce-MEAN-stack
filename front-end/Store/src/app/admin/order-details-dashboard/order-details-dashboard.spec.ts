import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderDetailsDashboard } from './order-details-dashboard';

describe('OrderDetailsDashboard', () => {
  let component: OrderDetailsDashboard;
  let fixture: ComponentFixture<OrderDetailsDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderDetailsDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrderDetailsDashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
