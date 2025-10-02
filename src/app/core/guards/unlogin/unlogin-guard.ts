import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const unloginGuard: CanActivateFn = (route, state) => {
  const pLATFORM_ID = inject(PLATFORM_ID);
  const router = inject(Router)
  if(isPlatformBrowser(pLATFORM_ID)) {

    if(localStorage.getItem("token") !== null) {
      // user login >>> can go to home
      return true;
    }else {
      // user not login >>> can't go to home
      router.navigate(['/signin'])
      return false;
    }

  }

  return true;
};
