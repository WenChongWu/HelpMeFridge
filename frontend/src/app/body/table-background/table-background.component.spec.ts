import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableBackgroundComponent } from './table-background.component';

describe('TableBackgroundComponent', () => {
  let component: TableBackgroundComponent;
  let fixture: ComponentFixture<TableBackgroundComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableBackgroundComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableBackgroundComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
