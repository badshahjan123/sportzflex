// ============================================
// SportzFlex - Storage Service
// AsyncStorage wrapper with typed access
// ============================================

import AsyncStorage from '@react-native-async-storage/async-storage';
import { isDev } from '../config';

class StorageService {
  /**
   * Get a typed value from storage
   */
  async get<T>(key: string): Promise<T | null> {
    try {
      const value = await AsyncStorage.getItem(key);
      if (value === null) return null;
      return JSON.parse(value) as T;
    } catch (error) {
      if (isDev) {
        console.error(`[Storage] Error getting key "${key}":`, error);
      }
      return null;
    }
  }

  /**
   * Set a typed value in storage
   */
  async set<T>(key: string, value: T): Promise<void> {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      if (isDev) {
        console.error(`[Storage] Error setting key "${key}":`, error);
      }
    }
  }

  /**
   * Remove a value from storage
   */
  async remove(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      if (isDev) {
        console.error(`[Storage] Error removing key "${key}":`, error);
      }
    }
  }

  /**
   * Get multiple values from storage
   */
  async getMultiple(keys: string[]): Promise<Record<string, unknown>> {
    try {
      const pairs = await AsyncStorage.multiGet(keys);
      const result: Record<string, unknown> = {};
      pairs.forEach(([key, value]) => {
        result[key] = value ? JSON.parse(value) : null;
      });
      return result;
    } catch (error) {
      if (isDev) {
        console.error('[Storage] Error getting multiple keys:', error);
      }
      return {};
    }
  }

  /**
   * Clear all storage
   */
  async clear(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      if (isDev) {
        console.error('[Storage] Error clearing storage:', error);
      }
    }
  }

  /**
   * Get all keys in storage
   */
  async getAllKeys(): Promise<string[]> {
    try {
      return await AsyncStorage.getAllKeys() as string[];
    } catch (error) {
      if (isDev) {
        console.error('[Storage] Error getting all keys:', error);
      }
      return [];
    }
  }
}

export const storageService = new StorageService();
