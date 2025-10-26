import {Database} from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
import {schema} from './schema';
import {models} from './models';

const adapter = new SQLiteAdapter({
  schema,
  jsi: true, // Use JSI for better performance (requires React Native 0.68+)
  onSetUpError: error => {
    console.error('Database setup error:', error);
  },
});

export const database = new Database({
  adapter,
  modelClasses: models,
});
