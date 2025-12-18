import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Dimensions,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const OTP_LENGTH = 4;
const RESEND_TIME = 30;
const CORRECT_OTP = '1234';

const { width, height } = Dimensions.get('window');

const OTPScreen = ({ navigation, route }: any) => {
  const contact = route.params?.mobileNumber;
  const [otps, setOtps] = useState<string[]>(new Array(OTP_LENGTH).fill(''));
  const [timer, setTimer] = useState<number>(RESEND_TIME);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const inputRefs = useRef<Array<TextInput | null>>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => setKeyboardVisible(true)
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => setKeyboardVisible(false)
    );
    startTimer();

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const startTimer = () => {
    setTimer(RESEND_TIME);
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleLogin = () => { navigation.replace('Login'); };

  const handleOtpChange = (text: string, index: number) => {
    setErrorMessage('');
    const newOtps = [...otps];

    if (text.length === 0) {
      newOtps[index] = '';
      setOtps(newOtps);
      if (index > 0) inputRefs.current[index - 1]?.focus();
      return;
    }

    if (/^\d$/.test(text)) {
      newOtps[index] = text;
      setOtps(newOtps);
      if (index < OTP_LENGTH - 1) inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace') {
      const newOtps = [...otps];
      if (otps[index] === '') {
        if (index > 0) {
          newOtps[index - 1] = '';
          setOtps(newOtps);
          inputRefs.current[index - 1]?.focus();
        }
      } else {
        newOtps[index] = '';
        setOtps(newOtps);
      }
    }
  };

  const handleResend = async () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      startTimer();
      setErrorMessage('');
      setOtps(new Array(OTP_LENGTH).fill(''));
    }, 1000);
  };

  const handleSubmit = async () => {
    const otp = otps.join('');
    const cleanedContact = contact.replace('+91 ', '').trim();

    if (otp.length < OTP_LENGTH) {
      setErrorMessage('Please enter all 4 digits of the OTP.');
      return;
    }

    setLoading(true);
    setTimeout(async () => {
      if (otp === CORRECT_OTP) {
        await AsyncStorage.multiSet([
          ['accessToken', 'mock_token_' + Date.now()],
          ['userId', 'user_' + cleanedContact],
          ['userName', 'User'],
          ['userPhone', cleanedContact || ''],
          ['profileUrl', ''],
        ]);
        setErrorMessage('');
        setLoading(false);
        navigation.replace('Bottom');
      } else {
        setErrorMessage('Incorrect OTP. Please try again.');
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <>
      {loading && (
        <View style={styles.loaderOverlay}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      )}

      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
        >
          <ScrollView
            contentContainerStyle={[
              styles.scrollContainer,
              keyboardVisible && styles.scrollContainerKeyboard,
            ]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            <View style={[
              styles.container,
              keyboardVisible && styles.contentCompact
            ]}>
              {(!keyboardVisible || height > 700) && (
                <Image source={require('../assets/otp_image.png')} style={[
                  styles.logo,
                  keyboardVisible && styles.logoSmall
                ]} />
              )}

              <Text style={styles.title}>{'Enter Verification Code'}</Text>
              <Text style={styles.subtitle}>
                {'Enter the 4 digit OTP sent to your mobile number'} {contact}
              </Text>

              <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.text}>Change Number</Text>
                <Image source={require('../assets/edit.png')} style={styles.icon} />
              </TouchableOpacity>

              <View style={styles.otpContainer}>
                {otps.map((digit, index) => (
                  <TextInput
                    key={index}
                    style={[
                      styles.otpInput, 
                      errorMessage ? { borderColor: '#FB0200', borderWidth: 1 } : {}
                    ]}
                    keyboardType="number-pad"
                    maxLength={1}
                    value={digit}
                    onChangeText={text => handleOtpChange(text, index)}
                    onKeyPress={e => handleKeyPress(e, index)}
                    ref={(ref) => {
                      inputRefs.current[index] = ref;
                    }}
                    returnKeyType={index === OTP_LENGTH - 1 ? 'done' : 'next'}
                    onSubmitEditing={index === OTP_LENGTH - 1 ? handleSubmit : undefined}
                  />
                ))}
              </View>

              {errorMessage ? (
                <Text style={styles.errorText}>{errorMessage}</Text>
              ) : null}

              <TouchableOpacity
                onPress={handleResend}
                disabled={timer > 0 || loading}
              >
                <Text style={[styles.resendText, (timer > 0 || loading) && { color: 'gray' }]}>
                  {'Resend OTP'} {timer > 0 ? `(${timer}s)` : ''}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.continueButton, loading && { opacity: 0.6 }]}
                onPress={handleSubmit}
                disabled={loading}
              >
                <Text style={styles.continueText}>{'Continue'}</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </>
  );
};

export default OTPScreen;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    marginBottom:10
  },
  logo: {
    width: width * 0.9,
    height: height * 0.35,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  logoSmall: {
    height: height * 0.2,
    marginBottom: 10,
  },
  contentCompact: {
    marginTop: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: '600',
    color: '#000',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#373B45',
    textAlign: 'center',
    marginLeft: 30,
    marginRight: 30,
    marginBottom: 20,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'center',
    backgroundColor: '#E7F0FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'center',
    marginBottom: 20,
  },
  text: {
    color: '#333333',
    fontSize: 13,
    fontWeight: '500',
    marginRight: 6,
  },
  icon: {
    width: 14,
    height: 14,
    tintColor: '#333333',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 30,
    marginTop: 40,
    gap: 20
  },
  otpInput: {
    width: 45,
    height: 45,
    borderRadius: 8,
    textAlign: 'center',
    fontSize: 18,
    marginHorizontal: 5,
    backgroundColor: '#fff',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    fontWeight: 'bold',
    color: '#000',
    shadowOffset: { width: 0, height: 2 },
  },
  resendText: {
    color: '#FB0200',
    fontSize: 11,
    fontWeight: "500",
    marginBottom: 20,
  },
  continueButton: {
    width: '100%',
    backgroundColor: '#3478F6',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
    elevation: 2,
  },
  continueText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  loaderOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
  container_background: {
    width: '100%',
    height: '100%'
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  scrollContainerKeyboard: {
    justifyContent: 'flex-end',
    paddingTop: Platform.OS === 'ios' ? -60 : -80,
   
  },
  errorText: {
    color: '#FB0200',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 10,
  },
});