import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThemeBarComponent } from './theme-bar.component';

describe('ThemeBarComponent', () => {
  let component: ThemeBarComponent;
  let fixture: ComponentFixture<ThemeBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ThemeBarComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ThemeBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
