import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedServiceAddItemToFridgeComponent } from './shared-service-add-item-to-fridge.component';

describe('SharedServiceAddItemToFridgeComponent', () => {
  let component: SharedServiceAddItemToFridgeComponent;
  let fixture: ComponentFixture<SharedServiceAddItemToFridgeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharedServiceAddItemToFridgeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SharedServiceAddItemToFridgeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
