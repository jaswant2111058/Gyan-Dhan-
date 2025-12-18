import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Modal,
  Dimensions,
} from 'react-native';
import Header from '../../component/Header';
import { COLOR } from '../../constants/color';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const scale = (size: number): number => (SCREEN_WIDTH / 375) * size;
const verticalScale = (size: number): number => (SCREEN_HEIGHT / 812) * size;
const moderateScale = (size: number, factor: number = 0.5): number => size + (scale(size) - size) * factor;

interface Loan {
  id: string;
  bankName: string;
  loanAmount: number;
  interestRate: number;
  loanType: 'secured' | 'unsecured';
  tenure?: string;
  processingFee?: string;
}

const MOCK_LOANS: Loan[] = [
  {
    id: '1',
    bankName: 'HDFC Bank',
    loanAmount: 500000,
    interestRate: 8.5,
    loanType: 'secured',
    tenure: '5 years',
    processingFee: '1%',
  },
  {
    id: '2',
    bankName: 'State Bank of India',
    loanAmount: 1000000,
    interestRate: 7.2,
    loanType: 'secured',
    tenure: '10 years',
    processingFee: '0.5%',
  },
  {
    id: '3',
    bankName: 'ICICI Bank',
    loanAmount: 300000,
    interestRate: 12.5,
    loanType: 'unsecured',
    tenure: '3 years',
    processingFee: '2%',
  },
  {
    id: '4',
    bankName: 'Axis Bank',
    loanAmount: 750000,
    interestRate: 9.8,
    loanType: 'secured',
    tenure: '7 years',
    processingFee: '1.5%',
  },
  {
    id: '5',
    bankName: 'Kotak Mahindra Bank',
    loanAmount: 200000,
    interestRate: 14.0,
    loanType: 'unsecured',
    tenure: '2 years',
    processingFee: '2.5%',
  },
  {
    id: '6',
    bankName: 'Punjab National Bank',
    loanAmount: 600000,
    interestRate: 8.0,
    loanType: 'secured',
    tenure: '6 years',
    processingFee: '1%',
  },
];

const mockFetchLoans = (): Promise<Loan[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const shouldFail = Math.random() < 0.1;
      if (shouldFail) {
        reject(new Error('Failed to fetch loans'));
      } else {
        resolve(MOCK_LOANS);
      }
    }, 1500);
  });
};

interface LoanListScreenProps {
  navigation: any;
}

const LoanListScreen: React.FC<LoanListScreenProps> = ({ navigation }) => {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [sortedAsc, setSortedAsc] = useState<boolean>(false);
  const [selectedLoan, setSelectedLoan] = useState<Loan | null>(null);
  const [modalVisible, setModalVisible] = useState<boolean>(false);

  useEffect(() => {
    fetchLoans();
  }, []);

  const fetchLoans = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await mockFetchLoans();
      setLoans(data);
    } catch (err) {
      setError('Unable to load loans. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSort = useCallback(() => {
    const sorted = [...loans].sort((a, b) => 
      sortedAsc ? b.interestRate - a.interestRate : a.interestRate - b.interestRate
    );
    setLoans(sorted);
    setSortedAsc(!sortedAsc);
  }, [loans, sortedAsc]);

  const openLoanDetail = useCallback((loan: Loan) => {
    navigation.navigate('ViewLoan', { loan });

  }, []);

  const closeLoanDetail = useCallback(() => {
    setModalVisible(false);
    setSelectedLoan(null);
  }, []);

  const formatAmount = (amount: number): string => {
    return `₹${(amount / 100000).toFixed(2)}L`;
  };

  if (loading) {
    return (
      <>
        <Header heading="Loans" />
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={COLOR.primary} />
          <Text style={styles.loadingText}>Loading loans...</Text>
        </View>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Header heading="Loans" />
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={fetchLoans}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </>
    );
  }

  return (
    <>
      <Header heading="Loans" />
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Available Loans</Text>
          <TouchableOpacity style={styles.sortButton} onPress={handleSort}>
            <Text style={styles.sortButtonText}>
              Sort by Rate {sortedAsc ? '↑' : '↓'}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView 
          style={styles.scrollView} 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {loans.map((loan) => (
            <TouchableOpacity
              key={loan.id}
              style={styles.loanCard}
              onPress={() => openLoanDetail(loan)}
              activeOpacity={0.7}
            >
              <View style={styles.loanHeader}>
                <Text style={styles.bankName}>{loan.bankName}</Text>
                <View style={[
                  styles.typeBadge,
                  { backgroundColor: loan.loanType === 'secured' ? '#e8f5e9' : '#fff3e0' }
                ]}>
                  <Text style={[
                    styles.typeText,
                    { color: loan.loanType === 'secured' ? '#2e7d32' : '#e65100' }
                  ]}>
                    {loan.loanType === 'secured' ? 'Secured' : 'Unsecured'}
                  </Text>
                </View>
              </View>

              <View style={styles.loanDetails}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Loan Amount</Text>
                  <Text style={styles.detailValue}>{formatAmount(loan.loanAmount)}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Interest Rate</Text>
                  <Text style={[styles.detailValue, styles.rateText]}>
                    {loan.interestRate}% p.a.
                  </Text>
                </View>
              </View>

              <View style={styles.viewDetailsContainer}>
                <Text style={styles.viewDetailsText}>Tap to view details →</Text>
              </View>
            </TouchableOpacity>
          ))}
          <View style={{ height: 100 }} />
        </ScrollView>
      </View>
    </>
  );
};

export default LoanListScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLOR.white || '#fff',
  },
  container: {
    flex: 1,
    paddingHorizontal: scale(16),
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(20),
  },
  loadingText: {
    marginTop: verticalScale(16),
    fontSize: moderateScale(16),
    color: COLOR.gray || '#666',
  },
  errorText: {
    fontSize: moderateScale(16),
    color: '#d32f2f',
    textAlign: 'center',
    marginBottom: verticalScale(20),
  },
  retryButton: {
    backgroundColor: COLOR.primary,
    paddingHorizontal: scale(32),
    paddingVertical: verticalScale(12),
    borderRadius: moderateScale(8),
  },
  retryButtonText: {
    color: '#fff',
    fontSize: moderateScale(16),
    fontWeight: '600',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: verticalScale(16),
    marginBottom: verticalScale(16),
  },
  headerTitle: {
    fontSize: moderateScale(20),
    fontWeight: '600',
    color: '#333',
  },
  sortButton: {
    backgroundColor: COLOR.tabBackground || '#f5f5f5',
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
    borderRadius: moderateScale(8),
  },
  sortButtonText: {
    fontSize: moderateScale(13),
    fontWeight: '500',
    color: COLOR.gray || '#666',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: verticalScale(20),
  },
  loanCard: {
    backgroundColor: COLOR.tabBackground || '#fff',
    borderRadius: moderateScale(14),
    padding: scale(16),
    marginBottom: verticalScale(12),
    shadowColor: COLOR.black || '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  loanHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: verticalScale(12),
  },
  bankName: {
    fontSize: moderateScale(17),
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  typeBadge: {
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(6),
  },
  typeText: {
    fontSize: moderateScale(11),
    fontWeight: '600',
  },
  loanDetails: {
    marginBottom: verticalScale(8),
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: verticalScale(8),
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
  rateText: {
    color: COLOR.primary,
  },
  viewDetailsContainer: {
    alignItems: 'flex-end',
    marginTop: verticalScale(4),
  },
  viewDetailsText: {
    fontSize: moderateScale(12),
    color: COLOR.primary,
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
    maxHeight: SCREEN_HEIGHT * 0.8,
    paddingBottom: verticalScale(20),
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(20),
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  modalTitle: {
    fontSize: moderateScale(20),
    fontWeight: '600',
    color: '#333',
  },
  closeButton: {
    width: moderateScale(32),
    height: moderateScale(32),
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: moderateScale(24),
    color: COLOR.gray || '#666',
  },
  modalBody: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(16),
  },
  modalRow: {
    marginBottom: verticalScale(16),
  },
  modalLabel: {
    fontSize: moderateScale(13),
    color: COLOR.gray || '#666',
    marginBottom: verticalScale(4),
  },
  modalValue: {
    fontSize: moderateScale(16),
    fontWeight: '600',
    color: '#333',
  },
  highlightText: {
    color: COLOR.primary,
    fontSize: moderateScale(18),
  },
  applyButton: {
    backgroundColor: COLOR.primary,
    paddingVertical: verticalScale(14),
    borderRadius: moderateScale(10),
    alignItems: 'center',
    marginTop: verticalScale(24),
  },
  applyButtonText: {
    color: '#fff',
    fontSize: moderateScale(16),
    fontWeight: '600',
  },
});