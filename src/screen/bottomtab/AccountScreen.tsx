import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Platform,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { getAuthData } from '../../service/getLocalStorage';
import Header from '../../component/Header';
import { COLOR } from '../../constants/color';
import { useFocusEffect } from '@react-navigation/native';

interface AccountScreenProps {
  navigation: any;
}

interface MenuItem {
  id: string;
  label: string;
  iconName: string;
  onPress: () => void;
  textColor?: string;
}

interface UserData {
  accessToken: string | null;
  userId: string | null;
  userName: string | null;
  userEmail: string | null;
  userPhone: string | null;
  profileUrl: string | null;
}

const AccountScreen: React.FC<AccountScreenProps> = ({ navigation }) => {
  const [userData, setUserData] = useState<UserData | undefined>();

  const getData = async () => {
    try {
      const authData = await getAuthData();
      setUserData(authData);
    } catch (error) {
      console.error('Error retrieving auth data:', error);
    }
  }

  useFocusEffect(
    useCallback(() => {
      getData();
    }, [])
  );

  const confirmLogout = useCallback(() => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  }, [navigation]);


  const navigateTo = useCallback(
    (screenName: string) => () => {
      navigation.navigate(screenName);
    },
    [navigation]
  );

  const menuItems: MenuItem[] = [
    {
      id: 'loans',
      label: `MY Loans`,
      iconName: 'wallet-outline',
      onPress: () => {}
    },
    {
      id: 'notification',
      label: 'Notification',
      iconName: 'notifications-outline',
      onPress: () => {}
    },
    {
      id: 'complaint',
      label: 'MY Complaint',
      iconName: 'ticket-outline',
      onPress: () => {}
    },
    {
      id: 'settings',
      label: 'Settings',
      iconName: 'settings-outline',
      onPress: () => {}
    },
    {
      id: 'logout',
      label: 'Logout',
      iconName: 'log-out-outline',
      onPress: () => { confirmLogout() },
    },
  ];

  return (
    <View style={styles.overlay}>
      <View style={styles.container}>
        <Header
          heading={"My Account"}
        />
        <View style={styles.contentContainer}>
          <View style={styles.profileContainer}>
            <Image
              source={userData?.profileUrl ? { uri: userData.profileUrl } : require('../../assets/profile_IMG.png')}
              style={styles.avatar}
            />
            <View style={styles.profileText}>
              <Text style={styles.name}>{userData?.userName}</Text>
              <Text style={styles.phone}>{userData?.userPhone}</Text>
              <TouchableOpacity onPress={navigateTo('Profile')}>
                <Text style={styles.viewProfile}>View Profile</Text>
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
          >
            {menuItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.menuItem}
                onPress={item.onPress}
                activeOpacity={0.7}
              >
                <Icon name={item.iconName} size={24} color="#333" />
                <Text style={[styles.menuText, item.textColor && { color: item.textColor }]}>
                  {item.label}
                </Text>
                <Icon name="chevron-forward-outline" size={20} color="#ccc" style={styles.chevron} />
              </TouchableOpacity>
            ))}
            <View style={{ height: 100 }} />
          </ScrollView>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  headerContainer: {
    backgroundColor: COLOR.primary,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  username: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  locationText: {
    color: '#fff',
    marginLeft: 5,
    fontSize: 14,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchInput: {
    marginLeft: 10,
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  contentContainer: {
    flex: 1,
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 12,
  },
  editIcon: {
    position: 'absolute',
    left: 62,
    top: 62,
    backgroundColor: '#1D1D3B',
    borderRadius: 15,
    padding: 5,
  },
  profileText: {
    marginLeft: 15,
    flex: 1,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333',
  },
  phone: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  viewProfile: {
    color: '#4285F4',
    fontSize: 14,
    marginTop: 6,
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderBottomWidth: 0.8,
    borderColor: '#e0e0e0',
  },
  menuText: {
    marginLeft: 15,
    fontSize: 15,
    fontWeight: '500',
    color: '#2F3A41',
    flex: 1,
  },
  chevron: {
    marginLeft: 'auto',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#fff',
    width: '80%',
    maxWidth: 340,
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    color: '#333',
    marginBottom: 25,
    lineHeight: 22,
  },
  modalButtonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 15,
  },
  cancelButton: {
    backgroundColor: '#f5f5f5',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    flex: 1,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  cancelText: {
    textAlign: 'center',
    fontWeight: '600',
    color: COLOR.gray,
    fontSize: 15,
  },
  logoutButton: {
    backgroundColor: COLOR.error,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    flex: 1,
  },
  logoutText: {
    textAlign: 'center',
    fontWeight: '600',
    color: COLOR.white,
    fontSize: 15,
  },
});

export default AccountScreen;