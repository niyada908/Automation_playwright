export const environments = {
  staging: {
    baseUrl: 'https://stage2.centrim.com.au',
    maintenanceUrl: 'https://stage2.centrim.com.au/maintenance',
    assetsPath: '/assets-list',
  },
  uk: {
    baseUrl: 'https://stage2.centrimlife.link',
    maintenanceUrl: 'https://stage2.centrimlife.link/maintenance',
    assetsPath: '/asset-list',
  },
} as const;

export const targetEnvironment = process.env.TEST_ENV === 'uk'
  ? environments.uk
  : environments.staging;

export default environments;
