import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Homegape } from './homepage';

describe('Homegape', () => {
  let component: Homegape;
  let fixture: ComponentFixture<Homegape>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Homegape]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Homegape);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
