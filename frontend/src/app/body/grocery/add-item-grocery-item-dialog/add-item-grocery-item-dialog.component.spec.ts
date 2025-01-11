import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddItemGroceryItemDialogComponent } from './add-item-grocery-item-dialog.component';

describe('AddItemGroceryItemDialogComponent', () => {
  let component: AddItemGroceryItemDialogComponent;
  let fixture: ComponentFixture<AddItemGroceryItemDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddItemGroceryItemDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddItemGroceryItemDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
