import React from 'react';
import { Image, Text, View, StyleSheet } from 'react-native';
import { COLOR } from '../../constants/color';
interface TabIconProps {
  icon: any;
  label: string;
  focused: boolean;
}

const TabIcon: React.FC<TabIconProps> = ({ icon, label, focused }) => {
  return (
    <View style={{ alignItems: 'center', alignContent: 'center', alignSelf: 'center', marginTop: 20 }}>
      <View style={[styles.boxStyle ,focused ? styles.activeIconWrapper : null]}>
        <Image
          source={icon}
          style={{
            width: 22,
            height: 22,
            marginLeft: 1,
            tintColor: focused ? '#fff' : '#231F20',
          }}
        />
        <Text
          style={{
            fontSize: 10,
            color: focused ? '#fff' : '#231F20',
            fontWeight: '500',
            marginTop: 3,
            alignItems: 'center',
            alignContent: 'center',
            alignSelf: 'center',
            textAlign: 'center',
          }}
        >
          {label}
        </Text>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({

  activeIconWrapper: {
    width:70,
    backgroundColor: COLOR.primary,
    padding: 12,
    borderRadius: 40,
  
    alignItems: 'center',
    alignContent: 'center',
    alignSelf: 'center',
  },
  boxStyle:{
    flexDirection:"column",
    justifyContent:"center",
    alignItems:"center",
    width:70
  }
});


export default TabIcon;