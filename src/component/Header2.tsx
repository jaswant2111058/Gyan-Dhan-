import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';
import { COLOR } from '../constants/color';

interface HeaderProps {
  heading: string;
  onBackPress?: () => void; 
}

const Header: React.FC<HeaderProps> = ({ heading, onBackPress }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.header}>
      <TouchableOpacity
        onPress={onBackPress ? onBackPress : () => navigation.goBack()} 
        style={styles.backButton}
      >
        <Icon name="left" color={COLOR.white} size={20} />
      </TouchableOpacity>

      <Text style={styles.headerText}>{heading}</Text>
      <View style={styles.placeholder} />
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Platform.OS === 'ios' ? 60 : 35,
    paddingBottom: 12,
    paddingHorizontal: 20,
    backgroundColor: COLOR.primary,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  backButton: {
    justifyContent: 'center',
    alignItems: 'center',
    padding:10,
  },
  headerText: {
    fontSize: 20,
    fontWeight: '600',
    color: COLOR.white,
    textAlign: 'center',
  },
  placeholder: {
    width: 40,
  },
});
