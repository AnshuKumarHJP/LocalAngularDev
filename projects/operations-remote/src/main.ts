import { initFederation } from '@angular-architects/native-federation';

initFederation(undefined, { logging: 'error' })
  .catch(err => console.error(err))
  .then(_ => import('./bootstrap'))
  .catch(err => console.error(err));
