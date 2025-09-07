import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MessagesDashboard } from './messages-dashboard';

describe('MessagesDashboard', () => {
  let component: MessagesDashboard;
  let fixture: ComponentFixture<MessagesDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MessagesDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MessagesDashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
