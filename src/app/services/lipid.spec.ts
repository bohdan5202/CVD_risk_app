import { TestBed } from '@angular/core/testing';

import { Lipid } from './lipid';

describe('Lipid', () => {
  let service: Lipid;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Lipid);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
