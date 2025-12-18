import AsyncStorage from '@react-native-async-storage/async-storage';

const LOCATION_REFRESH_INTERVAL = 10 * 60 * 1000;

export const getAuthData = async () => {
  try {
    const keys = [
      'accessToken',
      'userId',
      'userName',
      'userEmail',
      'userPhone',
      'profileUrl',
    ];

    const values = await AsyncStorage.multiGet(keys);

    const authData = values.reduce((acc, [key, value]) => {
      acc[key] = value;
      return acc;
    }, {} as Record<string, string | null>);

    return {
      accessToken: authData.accessToken,
      userId: authData.userId,
      userName: authData.userName,
      userEmail: authData.userEmail,
      userPhone: authData.userPhone,
      profileUrl: authData.profileUrl,
    };
  } catch (e) {
    console.error('Failed to retrieve auth data', e);
    throw e;
  }
};

export const getAccessToken = async () => {
  try {
    return await AsyncStorage.getItem('accessToken');
  } catch (e) {
    console.error('Failed to retrieve access token', e);
    throw e;
  }
};
