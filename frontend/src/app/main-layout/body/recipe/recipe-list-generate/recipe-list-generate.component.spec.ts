import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecipeListGenerateComponent } from './recipe-list-generate.component';

describe('RecipeListGenerateComponent', () => {
  let component: RecipeListGenerateComponent;
  let fixture: ComponentFixture<RecipeListGenerateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecipeListGenerateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecipeListGenerateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
