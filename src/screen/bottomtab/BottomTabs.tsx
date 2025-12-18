import React, { useEffect, useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Platform, BackHandler, Alert, StyleSheet } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import HomeScreen from './HomeScreen';
import Account from './AccountScreen';
import TabIcon from '../bottomtab/TabIcon';
import MyLoans from '../loan/MyLoans';
import { useFocusEffect } from '@react-navigation/native';
import { COLOR } from '../../constants/color';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';

export type BottomTabParamList = {
  Home: undefined;
  MyLoans: undefined;
  Account: undefined;
};

const Tab = createBottomTabNavigator<BottomTabParamList>();

type Props = NativeStackScreenProps<RootStackParamList, 'Bottom'>;

const BottomTabs: React.FC<Props> = ({ route }) => {
  const [activeTab, setActiveTab] = useState<keyof BottomTabParamList>('Home');
  const insets = useSafeAreaInsets();

  useFocusEffect(
    React.useCallback(() => {
      if (Platform.OS !== 'android') return;

      const onBackPress = () => {
        Alert.alert(
          'Hold on!',
          'Are you sure you want to exit the app?',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'YES', onPress: () => BackHandler.exitApp() },
          ]
        );
        return true;
      };

      const backHandler = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => backHandler.remove();
    }, [])
  );

  useEffect(() => {
    if (route.params?.tab !== undefined) {
      const tabNames: Array<keyof BottomTabParamList> = ['Home', 'MyLoans', 'Account'];
      const tabIndex = route.params.tab;
      if (tabIndex >= 0 && tabIndex < tabNames.length) {
        setActiveTab(tabNames[tabIndex]);
      }
    }
  }, [route.params?.tab]);

  const tabBarHeight = 65 + insets.bottom;

  const tabBarStyle = {
    ...styles.tabBar,
    height: tabBarHeight,
    paddingBottom: insets.bottom,
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <Tab.Navigator
        initialRouteName={activeTab}
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: tabBarStyle,
        }}
        screenListeners={{
          state: (e) => {
            const routeName = e.data.state.routes[e.data.state.index].name as keyof BottomTabParamList;
            setActiveTab(routeName);
          },
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon
                label="Home"
                icon={require('../../assets/house.png')}
                focused={focused}
              />
            ),
          }}
        />
        <Tab.Screen
          name="MyLoans"
          component={MyLoans}
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon
                label="My Loans"
                icon={require('../../assets/money.png')}
                focused={focused}
              />
            ),
          }}
        />
        <Tab.Screen
          name="Account"
          component={Account}
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon
                label="Account"
                icon={require('../../assets/user.png')}
                focused={focused}
              />
            ),
          }}
        />
      </Tab.Navigator>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  tabBar: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 10,
  },
  activeIconWrapper: {
    backgroundColor: COLOR.primary,
    marginTop: 10,
    padding: 10,
    borderRadius: 50,
  },
});

export default BottomTabs;