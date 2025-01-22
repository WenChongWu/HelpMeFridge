import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecipeDialogPageComponent } from './recipe-dialog-page.component';

describe('RecipeDialogPageComponent', () => {
  let component: RecipeDialogPageComponent;
  let fixture: ComponentFixture<RecipeDialogPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecipeDialogPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecipeDialogPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

