import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductDetailsDashboard } from './product-details-dashboard';

describe('ProductDetailsDashboard', () => {
  let component: ProductDetailsDashboard;
  let fixture: ComponentFixture<ProductDetailsDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDetailsDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductDetailsDashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
