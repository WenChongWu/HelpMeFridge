import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListItemWithButtonComponent } from './list-item-with-button.component';

describe('ListItemWithButtonComponent', () => {
  let component: ListItemWithButtonComponent;
  let fixture: ComponentFixture<ListItemWithButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListItemWithButtonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListItemWithButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
