import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MessageDetailsDashboard } from './message-details-dashboard';

describe('MessageDetailsDashboard', () => {
  let component: MessageDetailsDashboard;
  let fixture: ComponentFixture<MessageDetailsDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MessageDetailsDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MessageDetailsDashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
