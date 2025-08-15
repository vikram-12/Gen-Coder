import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenCoderComponent } from './gen-coder.component';

describe('GenCoderComponent', () => {
  let component: GenCoderComponent;
  let fixture: ComponentFixture<GenCoderComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GenCoderComponent]
    });
    fixture = TestBed.createComponent(GenCoderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
