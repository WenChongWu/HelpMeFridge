import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddItemRecipeDialogComponent } from './add-item-recipe-dialog.component';

describe('AddItemRecipeDialogComponent', () => {
  let component: AddItemRecipeDialogComponent;
  let fixture: ComponentFixture<AddItemRecipeDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddItemRecipeDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddItemRecipeDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
