import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  ActivityIndicator,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  Dimensions,
  Image
} from 'react-native';
import { COLOR } from '../constants/color';

const { width, height } = Dimensions.get('window');

const LoginScreen = ({ navigation }: any) => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [isChecked, setIsChecked] = useState(false);
  const [isValidNumber, setIsValidNumber] = useState(true);
  const [loading, setLoading] = useState(false);
  const [hasTriedSubmit, setHasTriedSubmit] = useState(false);
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => setKeyboardVisible(true)
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => setKeyboardVisible(false)
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  const openTerms = () => navigation.navigate('TermsAndConditions');

  const handleContinue = async () => {
    setHasTriedSubmit(true);
    const isValid = /^[6-9]\d{9}$/.test(mobileNumber);
    setIsValidNumber(isValid);

    if (!isChecked) {
      Alert.alert('Notice', 'Please accept the terms and conditions');
      return;
    }

    if (!isValid) {
      Alert.alert('Invalid Number', 'Please enter a valid digit mobile number');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('OTPScreen', { mobileNumber })
    }, 1000);
  };

  const handleMobileInput = (text: string) => {
    const cleanNumber = text.replace(/[^0-9]/g, '').slice(0, 10);
    setMobileNumber(cleanNumber);
    const valid = /^[6-9]\d{9}$/.test(cleanNumber);
    setIsValidNumber(valid);
    setHasTriedSubmit(cleanNumber.length > 0);
  };

  return (
    <>
      {loading && (
        <View style={styles.loaderOverlay}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      )}

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            contentContainerStyle={[
              styles.scrollContainer,
              keyboardVisible && styles.scrollContainerKeyboard,
            ]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            <View style={styles.container}>
              {(!keyboardVisible || height > 700) && (
                <Image
                  source={require('../assets/signup_background_image.png')}
                  style={[
                    styles.background,
                    keyboardVisible && styles.backgroundSmall,
                  ]}
                />
              )}

              <View style={keyboardVisible && styles.contentCompact}>
                <Text style={styles.title}>{'Welcome to GyanDhan'}</Text>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>{'Mobile Number'}</Text>

                  <View
                    style={[
                      styles.inputWrapper,
                      !isValidNumber && hasTriedSubmit && styles.inputWrapperError,
                    ]}
                  >
                    <Text style={styles.prefix}>🇮🇳 +91</Text>
                    <TextInput
                      style={styles.input}
                      placeholder={'Enter Mobile Number'}
                      keyboardType="phone-pad"
                      value={mobileNumber}
                      onChangeText={handleMobileInput}
                      maxLength={10}
                      placeholderTextColor="#A9A9A9"
                      returnKeyType="done"
                      onSubmitEditing={handleContinue}
                      blurOnSubmit={true}
                    />
                  </View>

                  {!isValidNumber && hasTriedSubmit && (
                    <Text style={styles.errorText}>
                      {"Please enter a valid 10-digit mobile number"}
                    </Text>
                  )}
                </View>

                <View style={styles.termsContainer}>
                  <TouchableOpacity
                    style={styles.checkbox}
                    onPress={() => setIsChecked(!isChecked)}
                    activeOpacity={0.7}
                  >
                    <View style={[styles.checkboxBase, isChecked && styles.checkboxChecked]}>
                      {isChecked && <Text style={styles.checkmark}>✓</Text>}
                    </View>
                  </TouchableOpacity>
                  <View style={styles.termsTextContainer}>
                    <Text style={styles.termsText}>
                      {"By Proceeding You Agree to Our"}
                    </Text>
                    <TouchableOpacity>
                      <Text style={styles.linkText}>
                        {'Terms and Conditions'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <TouchableOpacity
                  style={[
                    styles.button,
                    (!isChecked || !isValidNumber) && styles.buttonDisabled,
                  ]}
                  onPress={handleContinue}
                  disabled={!isChecked || !isValidNumber}
                >
                  <Text style={styles.buttonText}>{'Get OTP'}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </>
  );
};

const styles = StyleSheet.create({
  containerBackground: { width: '100%', height: '100%' },
  loaderOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
  container: {
    width: '100%',
    padding: 20,
  },
  background: {
    width: width * 0.9,
    height: height * 0.35,
    alignSelf: 'center',
    marginBottom: 20,
  },
  backgroundSmall: {
    height: height * 0.2,
    marginBottom: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 20,
    color: '#000',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 30,
    color: '#7C7C7C',
    marginHorizontal: 20,
  },
  contentCompact: {
    marginTop: 10,
  },
  inputContainer: { marginBottom: 20 },
  label: { fontSize: 11, marginBottom: 8, color: '#797979' },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D9E7FE',
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  prefix: { fontSize: 14, color: '#000', marginRight: 4 },
  input: { flex: 1, height: 50, fontSize: 14, color: '#000' },
  inputError: { borderColor: 'red' },
  errorText: { color: 'red', fontSize: 11, marginTop: 5 },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  checkbox: {
    marginRight: 3,
  },
  checkboxBase: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#aaa',
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#0a9e1a',
    borderColor: '#0a9e1a',
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  termsTextContainer: {
    marginLeft: 3,
    flexDirection: 'row',
    alignItems: 'center',
  },
  termsText: { fontSize: 11, color: COLOR.black, flexShrink: 1 },
  linkText: {
    fontSize: 12,
    color: COLOR.primary,
    fontWeight: 'bold',
    flexShrink: 1,
  },
  button: {
    backgroundColor: COLOR.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonDisabled: { backgroundColor: '#cccccc' },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  scrollContainerKeyboard: {
    justifyContent: 'flex-end',
    paddingTop: Platform.OS === 'ios' ? -60 : -80,
  },
  inputWrapperError: {
    borderColor: 'red',
  },
});

export default LoginScreen;