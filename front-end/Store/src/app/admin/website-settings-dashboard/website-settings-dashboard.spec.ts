import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WebsiteSettingsDashboard } from './website-settings-dashboard';

describe('WebsiteSettingsDashboard', () => {
  let component: WebsiteSettingsDashboard;
  let fixture: ComponentFixture<WebsiteSettingsDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WebsiteSettingsDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WebsiteSettingsDashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
