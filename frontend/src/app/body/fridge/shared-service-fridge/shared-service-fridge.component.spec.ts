import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedServiceFridgeComponent } from './shared-service-fridge.component';

describe('SharedServiceFridgeComponent', () => {
  let component: SharedServiceFridgeComponent;
  let fixture: ComponentFixture<SharedServiceFridgeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharedServiceFridgeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SharedServiceFridgeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
