import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../component/Header2';
import { COLOR } from '../../constants/color';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const scale = (size: number): number => (SCREEN_WIDTH / 375) * size;
const verticalScale = (size: number): number => (SCREEN_HEIGHT / 812) * size;
const moderateScale = (size: number, factor: number = 0.5): number => size + (scale(size) - size) * factor;


const LoanDetailScreen = ({ navigation, route } :any) => {
  const { loan } = route.params;

  const formatAmount = (amount: number): string => {
    return `₹${(amount / 100000).toFixed(2)}L`;
  };

  const calculateEMI = (): string => {
    const principal = loan.loanAmount;
    const rate = loan.interestRate / 12 / 100;
    const tenureMonths = parseInt(loan.tenure || '5') * 12;
    const emi = (principal * rate * Math.pow(1 + rate, tenureMonths)) / (Math.pow(1 + rate, tenureMonths) - 1);
    return `₹${(emi / 1000).toFixed(2)}K`;
  };

  const calculateTotalPayable = (): string => {
    const tenureMonths = parseInt(loan.tenure || '5') * 12;
    const emiAmount = loan.loanAmount * (loan.interestRate / 12 / 100) * Math.pow(1 + loan.interestRate / 12 / 100, tenureMonths) / (Math.pow(1 + loan.interestRate / 12 / 100, tenureMonths) - 1);
    const total = emiAmount * tenureMonths;
    return `₹${(total / 100000).toFixed(2)}L`;
  };

  return (
    <>
      <Header heading="Loan Details" />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.bankCard}>
          <View style={styles.bankHeader}>
            <Text style={styles.bankName}>{loan.bankName}</Text>
            <View style={[
              styles.typeBadge,
              { backgroundColor: loan.loanType === 'secured' ? '#e8f5e9' : '#fff3e0' }
            ]}>
              <Text style={[
                styles.typeText,
                { color: loan.loanType === 'secured' ? '#2e7d32' : '#e65100' }
              ]}>
                {loan.loanType === 'secured' ? 'Secured Loan' : 'Unsecured Loan'}
              </Text>
            </View>
          </View>

          <View style={styles.amountContainer}>
            <Text style={styles.amountLabel}>Loan Amount</Text>
            <Text style={styles.amountValue}>{formatAmount(loan.loanAmount)}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Loan Information</Text>
          
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Interest Rate</Text>
                <Text style={styles.infoValue}>{loan.interestRate}% p.a.</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Tenure</Text>
                <Text style={styles.infoValue}>{loan.tenure || 'N/A'}</Text>
              </View>
            </View>

            <View style={styles.separator} />

            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Processing Fee</Text>
                <Text style={styles.infoValue}>{loan.processingFee || 'N/A'}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>EMI (approx.)</Text>
                <Text style={styles.infoValue}>{calculateEMI()}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Repayment Details</Text>
          
          <View style={styles.detailCard}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Principal Amount</Text>
              <Text style={styles.detailValue}>{formatAmount(loan.loanAmount)}</Text>
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Total Interest</Text>
              <Text style={styles.detailValue}>
                ₹{((parseFloat(calculateTotalPayable().replace('₹', '').replace('L', '')) - loan.loanAmount / 100000) * 100000 / 100000).toFixed(2)}L
              </Text>
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Total Payable</Text>
              <Text style={[styles.detailValue, styles.highlightValue]}>
                {calculateTotalPayable()}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Features</Text>
          
          <View style={styles.featuresCard}>
            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureIconText}>✓</Text>
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Quick Approval</Text>
                <Text style={styles.featureDescription}>Get approval within 24-48 hours</Text>
              </View>
            </View>

            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureIconText}>✓</Text>
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Flexible Repayment</Text>
                <Text style={styles.featureDescription}>Choose your EMI date</Text>
              </View>
            </View>

            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureIconText}>✓</Text>
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>No Hidden Charges</Text>
                <Text style={styles.featureDescription}>Transparent pricing</Text>
              </View>
            </View>

            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureIconText}>✓</Text>
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Prepayment Option</Text>
                <Text style={styles.featureDescription}>No prepayment penalty after 6 months</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Documents Required</Text>
          
          <View style={styles.documentsCard}>
            <View style={styles.documentItem}>
              <Text style={styles.documentBullet}>•</Text>
              <Text style={styles.documentText}>Identity Proof (Aadhaar/PAN Card)</Text>
            </View>
            <View style={styles.documentItem}>
              <Text style={styles.documentBullet}>•</Text>
              <Text style={styles.documentText}>Address Proof</Text>
            </View>
            <View style={styles.documentItem}>
              <Text style={styles.documentBullet}>•</Text>
              <Text style={styles.documentText}>Income Proof (Salary Slips/ITR)</Text>
            </View>
            <View style={styles.documentItem}>
              <Text style={styles.documentBullet}>•</Text>
              <Text style={styles.documentText}>Bank Statements (Last 6 months)</Text>
            </View>
            {loan.loanType === 'secured' && (
              <View style={styles.documentItem}>
                <Text style={styles.documentBullet}>•</Text>
                <Text style={styles.documentText}>Property Documents (for secured loan)</Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.applyButton}
            activeOpacity={0.7}
          >
            <Text style={styles.applyButtonText}>Apply for Loan</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.contactButton}
            activeOpacity={0.7}
          >
            <Text style={styles.contactButtonText}>Contact Bank</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </>
  );
};

export default LoanDetailScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLOR.white || '#fff',
  },
  container: {
    flex: 1,
  },
  bankCard: {
    backgroundColor: COLOR.primary,
    marginHorizontal: scale(16),
    marginTop: verticalScale(16),
    marginBottom: verticalScale(20),
    borderRadius: moderateScale(14),
    padding: scale(20),
    ...Platform.select({
      ios: {
        shadowColor: COLOR.black || '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  bankHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: verticalScale(20),
  },
  bankName: {
    fontSize: moderateScale(20),
    fontWeight: '600',
    color: '#fff',
    flex: 1,
  },
  typeBadge: {
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    borderRadius: moderateScale(8),
  },
  typeText: {
    fontSize: moderateScale(11),
    fontWeight: '600',
  },
  amountContainer: {
    alignItems: 'center',
  },
  amountLabel: {
    fontSize: moderateScale(13),
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: verticalScale(4),
  },
  amountValue: {
    fontSize: moderateScale(32),
    fontWeight: '700',
    color: '#fff',
  },
  section: {
    marginBottom: verticalScale(24),
    paddingHorizontal: scale(16),
  },
  sectionTitle: {
    fontSize: moderateScale(18),
    fontWeight: '600',
    color: '#333',
    marginBottom: verticalScale(12),
  },
  infoCard: {
    backgroundColor: COLOR.tabBackground || '#fff',
    borderRadius: moderateScale(14),
    padding: scale(16),
    ...Platform.select({
      ios: {
        shadowColor: COLOR.black || '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoItem: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: 1,
    backgroundColor: '#e0e0e0',
    marginHorizontal: scale(12),
  },
  infoLabel: {
    fontSize: moderateScale(12),
    color: COLOR.gray || '#666',
    marginBottom: verticalScale(4),
  },
  infoValue: {
    fontSize: moderateScale(16),
    fontWeight: '600',
    color: '#333',
  },
  separator: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: verticalScale(12),
  },
  detailCard: {
    backgroundColor: COLOR.tabBackground || '#fff',
    borderRadius: moderateScale(14),
    padding: scale(16),
    ...Platform.select({
      ios: {
        shadowColor: COLOR.black || '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: verticalScale(12),
  },
  detailLabel: {
    fontSize: moderateScale(14),
    color: COLOR.gray || '#666',
  },
  detailValue: {
    fontSize: moderateScale(15),
    fontWeight: '600',
    color: '#333',
  },
  highlightValue: {
    color: COLOR.primary,
    fontSize: moderateScale(17),
  },
  featuresCard: {
    backgroundColor: COLOR.tabBackground || '#fff',
    borderRadius: moderateScale(14),
    padding: scale(16),
    ...Platform.select({
      ios: {
        shadowColor: COLOR.black || '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(16),
  },
  featureIcon: {
    width: moderateScale(32),
    height: moderateScale(32),
    borderRadius: moderateScale(16),
    backgroundColor: '#e8f5e9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(12),
  },
  featureIconText: {
    fontSize: moderateScale(16),
    color: '#2e7d32',
    fontWeight: '600',
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: moderateScale(14),
    fontWeight: '600',
    color: '#333',
    marginBottom: verticalScale(2),
  },
  featureDescription: {
    fontSize: moderateScale(12),
    color: COLOR.gray || '#666',
  },
  documentsCard: {
    backgroundColor: COLOR.tabBackground || '#fff',
    borderRadius: moderateScale(14),
    padding: scale(16),
    ...Platform.select({
      ios: {
        shadowColor: COLOR.black || '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  documentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(8),
  },
  documentBullet: {
    fontSize: moderateScale(18),
    color: COLOR.primary,
    marginRight: scale(8),
    fontWeight: '600',
  },
  documentText: {
    fontSize: moderateScale(14),
    color: '#333',
    flex: 1,
  },
  buttonContainer: {
    paddingHorizontal: scale(16),
    paddingBottom: verticalScale(24),
    marginTop: verticalScale(8),
  },
  applyButton: {
    backgroundColor: COLOR.primary,
    paddingVertical: verticalScale(14),
    borderRadius: moderateScale(12),
    alignItems: 'center',
    marginBottom: verticalScale(12),
    ...Platform.select({
      ios: {
        shadowColor: COLOR.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  applyButtonText: {
    color: '#fff',
    fontSize: moderateScale(16),
    fontWeight: '600',
  },
  contactButton: {
    backgroundColor: COLOR.tabBackground || '#fff',
    paddingVertical: verticalScale(14),
    borderRadius: moderateScale(12),
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLOR.primary,
  },

  contactButtonText: {
    color: COLOR.primary,
    fontSize: moderateScale(16),
    fontWeight: '600',
  },
});