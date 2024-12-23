import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListItemWithTextComponent } from './list-item-with-text.component';

describe('ListItemWithTextComponent', () => {
  let component: ListItemWithTextComponent;
  let fixture: ComponentFixture<ListItemWithTextComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListItemWithTextComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListItemWithTextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
