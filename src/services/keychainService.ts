import * as Keychain from 'react-native-keychain';

const AUTH_SERVICE = 'com.orbitapp.auth';

export interface StoredCredentials {
  token: string;
  username: string;
}

/**
 * Secure token storage using OS Keychain (iOS) and Keystore (Android) via react-native-keychain.
 * As required: AsyncStorage / MMKV are NOT used for sensitive auth tokens.
 */
export const keychainService = {
  async saveAuthToken(token: string, username: string): Promise<boolean> {
    try {
      await Keychain.setGenericPassword(username, token, {
        service: AUTH_SERVICE,
        accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
      });
      return true;
    } catch (error) {
      console.error('Error saving token to secure keychain:', error);
      return false;
    }
  },

  async getAuthToken(): Promise<StoredCredentials | null> {
    try {
      const credentials = await Keychain.getGenericPassword({
        service: AUTH_SERVICE,
      });
      if (credentials) {
        return {
          username: credentials.username,
          token: credentials.password, // Password field stores the JWT access token
        };
      }
      return null;
    } catch (error) {
      console.error('Error reading token from secure keychain:', error);
      return null;
    }
  },

  async clearAuthToken(): Promise<boolean> {
    try {
      await Keychain.resetGenericPassword({ service: AUTH_SERVICE });
      return true;
    } catch (error) {
      console.error('Error clearing token from secure keychain:', error);
      return false;
    }
  },
};
