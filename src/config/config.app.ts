type appConfigType = {
  appName: string;
  region: string;
  appPath: string;
};

const appConfig: appConfigType = {
  appName: 'screen-recorder',
  region: process.env.AWS_REGION ?? 'us-east-1',
  appPath: '../../apps/next-record-app/out',
};

export { appConfig };
export type { appConfigType };
