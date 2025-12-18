import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../component/Header';
import { COLOR } from '../../constants/color';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const scale = (size: number): number => (SCREEN_WIDTH / 375) * size;
const verticalScale = (size: number): number => (SCREEN_HEIGHT / 812) * size;
const moderateScale = (size: number, factor: number = 0.5): number => size + (scale(size) - size) * factor;

interface MyLoansProps {
  navigation: any;
}

const MyLoans: React.FC<MyLoansProps> = ({ navigation }) => {
  const handleExploreLoans = () => {
  };

  return (
    <>
      <Header heading="My Loans" />
      <View style={styles.container}>
        <View style={styles.emptyContainer}>
          <View style={styles.iconContainer}>
            <Image
              source={require('../../assets/vahan_money.png')}
              style={styles.emptyIcon}
            />
          </View>

          <Text style={styles.emptyTitle}>No Loans Yet</Text>
          <Text style={styles.emptySubtitle}>
            You haven't taken any loans yet. Explore our loan options to find the perfect match for your needs.
          </Text>

          <TouchableOpacity 
            style={styles.exploreButton}
            onPress={handleExploreLoans}
            activeOpacity={0.7}
          >
            <Text style={styles.exploreButtonText}>Explore Loans</Text>
          </TouchableOpacity>

          <View style={styles.featuresContainer}>
            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureIconText}>⚡</Text>
              </View>
              <Text style={styles.featureText}>Quick Approval</Text>
            </View>

            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureIconText}>💰</Text>
              </View>
              <Text style={styles.featureText}>Low Interest Rates</Text>
            </View>

            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureIconText}>🔒</Text>
              </View>
              <Text style={styles.featureText}>Secure Process</Text>
            </View>
          </View>
        </View>
      </View>
    </>
  );
};

export default MyLoans;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLOR.white || '#fff',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(20),
  },
  emptyContainer: {
    alignItems: 'center',
    width: '100%',
    marginTop: verticalScale(-60),
  },
  iconContainer: {
    width: moderateScale(120),
    height: moderateScale(120),
    borderRadius: moderateScale(60),
    backgroundColor: COLOR.tabBackground || '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: verticalScale(24),
    shadowColor: COLOR.black || '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  emptyIcon: {
    width: moderateScale(70),
    height: moderateScale(70),
    resizeMode: 'contain',
  },
  emptyTitle: {
    fontSize: moderateScale(24),
    fontWeight: '600',
    color: '#333',
    marginBottom: verticalScale(12),
  },
  emptySubtitle: {
    fontSize: moderateScale(15),
    color: COLOR.gray || '#666',
    textAlign: 'center',
    lineHeight: moderateScale(22),
    marginBottom: verticalScale(32),
    paddingHorizontal: scale(10),
  },
  exploreButton: {
    backgroundColor: COLOR.primary,
    paddingHorizontal: scale(48),
    paddingVertical: verticalScale(14),
    borderRadius: moderateScale(12),
    shadowColor: COLOR.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  exploreButtonText: {
    color: '#fff',
    fontSize: moderateScale(16),
    fontWeight: '600',
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: verticalScale(48),
    paddingHorizontal: scale(10),
  },
  featureItem: {
    alignItems: 'center',
    flex: 1,
  },
  featureIcon: {
    width: moderateScale(56),
    height: moderateScale(56),
    borderRadius: moderateScale(28),
    backgroundColor: COLOR.tabBackground || '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: verticalScale(8),
  },
  featureIconText: {
    fontSize: moderateScale(26),
  },
  featureText: {
    fontSize: moderateScale(12),
    color: COLOR.gray || '#666',
    textAlign: 'center',
    fontWeight: '500',
  },
});