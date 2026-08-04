const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'operations',

  exposes: {
    './Attendance': './projects/operations-remote/src/app/features/operations.components.ts',
    './GenerateDocs': './projects/operations-remote/src/app/features/operations.components.ts',
    './ImportMaster': './projects/operations-remote/src/app/features/operations.components.ts',
    './DashboardBuilder': './projects/operations-remote/src/app/dashboard-config/components/dashboard-config-main/dashboard-config-main.ts',
    './DashboardBuilderRoutes': './projects/operations-remote/src/app/dashboard-config/dashboard-config.routes.ts',
  },

  shared: {
    ...shareAll({
      singleton: true,
      strictVersion: true,
      requiredVersion: 'auto'
    }),
  },

  skip: [
    'rxjs/ajax',
    'rxjs/fetch',
    'rxjs/testing',
    'rxjs/webSocket',
  ]
});
