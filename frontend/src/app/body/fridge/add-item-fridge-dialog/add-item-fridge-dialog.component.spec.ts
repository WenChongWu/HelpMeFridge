import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddItemFridgeDialogComponent } from './add-item-fridge-dialog.component';

describe('AddItemFridgeDialogComponent', () => {
  let component: AddItemFridgeDialogComponent;
  let fixture: ComponentFixture<AddItemFridgeDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddItemFridgeDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddItemFridgeDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
