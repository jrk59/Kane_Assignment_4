import { TestBed } from '@angular/core/testing';

import { GetSelectedService } from './get-selected-service';

describe('GetSelectedService', () => {
  let service: GetSelectedService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GetSelectedService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
