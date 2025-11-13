import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function PaymentMethodScreen() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerSection}>
        <Text style={styles.title}>결제수단을 연동해주세요</Text>
        <Text style={styles.subtitle}>
          자동 더치 정산을 위해 결제수단 연동이 필요합니다
        </Text>
      </View>

      <View style={styles.verifiedSection}>
        <View style={styles.verifiedBadge}>
          <Text style={styles.checkmark}>✓</Text>
        </View>
        <Text style={styles.verifiedText}>본인 인증 완료</Text>
      </View>

      <View style={styles.buttonSection}>
        <TouchableOpacity
          style={styles.cardButton}
          onPress={() => {
            // 더미 동작
            console.log('체크카드 연동');
          }}
        >
          <View style={styles.buttonContent}>
            <Text style={styles.buttonIcon}>💳</Text>
            <View style={styles.buttonTextContainer}>
              <Text style={styles.buttonTitle}>체크카드 연동하기</Text>
              <Text style={styles.buttonSubtitle}>
                카드 결제 시 자동으로 정산됩니다
              </Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.accountButton}
          onPress={() => {
            // 더미 동작
            console.log('계좌 연동');
          }}
        >
          <View style={styles.buttonContent}>
            <Text style={styles.buttonIcon}>🏦</Text>
            <View style={styles.buttonTextContainer}>
              <Text style={styles.buttonTitle}>계좌 연동하기</Text>
              <Text style={styles.buttonSubtitle}>
                계좌 이체로 자동 정산됩니다
              </Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </View>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.nextButton}
        onPress={() => navigation.navigate('GroupCreate')}
      >
        <Text style={styles.nextButtonText}>다음</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f7',
  },
  content: {
    padding: 20,
  },
  headerSection: {
    marginTop: 20,
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    lineHeight: 22,
  },
  verifiedSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e8f5e9',
    padding: 16,
    borderRadius: 12,
    marginBottom: 32,
  },
  verifiedBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#4caf50',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  verifiedText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2e7d32',
  },
  buttonSection: {
    marginBottom: 32,
  },
  cardButton: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  accountButton: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  buttonTextContainer: {
    flex: 1,
  },
  buttonTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  buttonSubtitle: {
    fontSize: 14,
    color: '#666666',
  },
  arrow: {
    fontSize: 24,
    color: '#cccccc',
    fontWeight: '300',
  },
  nextButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    marginTop: 20,
  },
  nextButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});

