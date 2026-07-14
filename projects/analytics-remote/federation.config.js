const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'analytics',

  exposes: {
    './Dashboard': './projects/analytics-remote/src/app/features/dashboard/dashboard.ts',
    './EmpMaster': './projects/analytics-remote/src/app/features/emp-master/emp-master.component.ts',
    './AttritionAnalysis': './projects/analytics-remote/src/app/features/attrition-analysis/attrition-analysis.component.ts',
    './Retention': './projects/analytics-remote/src/app/features/retention/retention.component.ts',
    './Tenure': './projects/analytics-remote/src/app/features/tenure/tenure.component.ts',
    './Headcount': './projects/analytics-remote/src/app/features/headcount/headcount.component.ts',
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
