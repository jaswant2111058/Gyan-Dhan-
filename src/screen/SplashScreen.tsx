import { useEffect, useRef } from 'react';
import { ImageBackground, StyleSheet} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';


const SplashScreen: React.FC = ({ navigation }: any) => {
  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;
    checkAuthAndNavigate();

    return () => {
      isMounted.current = false;
    };
  }, []);


  const checkAuthAndNavigate = async () => {
    try {
      const accessToken = await AsyncStorage.getItem('accessToken');

      setTimeout(() => {
        if (!isMounted.current) {
          return;
        }

        if (!navigation || !navigation.replace) {
          console.error('Navigation object is invalid');
          return;
        }

        if (!accessToken) {
          navigation.replace('Login');
        } else {
          navigation.replace('Bottom');
        }
      }, 2000);
    } catch (error) {
      console.error('Error checking auth status:', error);
      setTimeout(() => {
        if (isMounted.current && navigation && navigation.replace) {
          navigation.replace('Login');
        }
      }, 2000);
    }
  };

  return (
    <ImageBackground
      source={require('./../assets/Splash.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  yellow: {
    position: 'absolute',
    left: '25%',
    top: '30%',
    width: 40,
    height: 40,
    backgroundColor: 'gold',
    transform: [{ rotate: '45deg' }],
  },
  green: {
    position: 'absolute',
    right: '25%',
    top: '30%',
    width: 40,
    height: 40,
    backgroundColor: 'green',
    transform: [{ rotate: '-45deg' }],
  },
  wheel: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'gray',
    marginTop: 20,
  },
});

export default SplashScreen;