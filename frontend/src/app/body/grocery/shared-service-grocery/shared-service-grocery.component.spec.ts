import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedServiceGroceryComponent } from './shared-service-grocery.component';

describe('SharedServiceGroceryComponent', () => {
  let component: SharedServiceGroceryComponent;
  let fixture: ComponentFixture<SharedServiceGroceryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharedServiceGroceryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SharedServiceGroceryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
