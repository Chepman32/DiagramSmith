import React, {createContext, useContext, useEffect, useState} from 'react';
import {Database} from '@nozbe/watermelondb';
import {database} from './database';

interface DatabaseContextValue {
  database: Database;
  isReady: boolean;
}

const DatabaseContext = createContext<DatabaseContextValue | undefined>(undefined);

export const useDatabase = () => {
  const context = useContext(DatabaseContext);
  if (!context) {
    throw new Error('useDatabase must be used within DatabaseProvider');
  }
  return context;
};

interface DatabaseProviderProps {
  children: React.ReactNode;
}

export const DatabaseProvider: React.FC<DatabaseProviderProps> = ({children}) => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const initDatabase = async () => {
      try {
        // Database is already initialized in database.ts
        // Perform any migrations or initial setup here
        setIsReady(true);
      } catch (error) {
        console.error('Failed to initialize database:', error);
      }
    };

    initDatabase();
  }, []);

  if (!isReady) {
    return null; // Or a loading screen
  }

  return (
    <DatabaseContext.Provider value={{database, isReady}}>{children}</DatabaseContext.Provider>
  );
};
