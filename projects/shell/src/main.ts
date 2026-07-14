import { initFederation } from '@angular-architects/native-federation';

initFederation('/assets/federation.manifest.json', { logging: 'error' })
  .catch(err => console.error(err))
  .then(_ => import('./bootstrap'))
  .catch(err => console.error(err));
