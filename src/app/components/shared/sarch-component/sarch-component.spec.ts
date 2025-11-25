import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SarchComponent } from './sarch-component';

describe('SarchComponent', () => {
  let component: SarchComponent;
  let fixture: ComponentFixture<SarchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SarchComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SarchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
