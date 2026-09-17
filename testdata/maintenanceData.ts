export const maintenanceData = {
  createRequest: {
    title: 'Job Request',
    type: 'aanewtype',
    priority: 'Low',
    hazard: 'Yes',
    assignee: 'admin assign',
  },
  multipleRequest: {
    title: 'multiple request',
    type: 'awwwww',
    priority: 'Low',
    outOfOrder: 'Yes',
    site: 'Sydney',
    description: 'request',
  },
  createJobWithoutTitle: {
    type: 'aanewtype',
  },
} as const;

export default maintenanceData;
