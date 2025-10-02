import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { unloginGuard } from './unlogin-guard';

describe('unloginGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => unloginGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
