import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screen/LoginScreen';
import OTPScreen from '../screen/OTPScreen';
import BottomTabs from '../screen/bottomtab/BottomTabs';
import SplashScreen from '../screen/SplashScreen';
import ViewLoan from '../screen/loan/ViewLoan';

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  OTPScreen: undefined;
  ViewLoan: { loanId?: string } | undefined;
  Bottom: { tab?: number } | undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Splash">
      <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <Stack.Screen name="OTPScreen" component={OTPScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Bottom" component={BottomTabs} options={{ headerShown: false }} />
      <Stack.Screen name="ViewLoan" component={ViewLoan} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
};

export default AppNavigator;