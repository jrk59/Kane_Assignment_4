import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckoutCard } from './checkout-card';

describe('CheckoutCard', () => {
  let component: CheckoutCard;
  let fixture: ComponentFixture<CheckoutCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckoutCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CheckoutCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
