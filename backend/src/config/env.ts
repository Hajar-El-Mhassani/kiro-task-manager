import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || '4000',
  dynamoLocal: process.env.DYNAMO_LOCAL === 'true',
  awsRegion: process.env.AWS_REGION || 'local',
  awsAccessKeyId: process.env.AWS_ACCESS_KEY_ID || 'task',
  awsSecretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || 'task',
  taskTableName: process.env.TASK_TABLE_NAME || 'TaskManagerTasks',
};
