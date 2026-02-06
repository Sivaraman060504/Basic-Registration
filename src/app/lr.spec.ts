import { TestBed } from '@angular/core/testing';

import { LR } from './lr';

describe('LR', () => {
  let service: LR;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LR);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
