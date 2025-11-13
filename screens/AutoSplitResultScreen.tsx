import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const dummyMembers = [
  { id: '1', name: '김철수', amount: 12000 },
  { id: '2', name: '이영희', amount: 12000 },
  { id: '3', name: '박민수', amount: 12000 },
];

export default function AutoSplitResultScreen() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.eventCard}>
        <View style={styles.eventHeader}>
          <Text style={styles.eventIcon}>☕</Text>
          <View style={styles.eventInfo}>
            <Text style={styles.eventTitle}>카페</Text>
            <Text style={styles.eventAmount}>36,000원</Text>
          </View>
        </View>
        <View style={styles.ruleBadge}>
          <Text style={styles.ruleBadgeText}>규칙 충족 → 자동 더치 완료</Text>
        </View>
      </View>

      <View style={styles.resultSection}>
        <Text style={styles.resultTitle}>정산 결과</Text>
        <Text style={styles.resultSubtitle}>
          {dummyMembers.length}명이 균등 분할했습니다
        </Text>

        <View style={styles.membersList}>
          {dummyMembers.map((member) => (
            <View key={member.id} style={styles.memberCard}>
              <View style={styles.memberInfo}>
                <View style={styles.memberAvatar}>
                  <Text style={styles.memberAvatarText}>
                    {member.name.charAt(0)}
                  </Text>
                </View>
                <Text style={styles.memberName}>{member.name}</Text>
              </View>
              <Text style={styles.memberAmount}>
                {member.amount.toLocaleString()}원
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.summaryCard}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>총 결제 금액</Text>
          <Text style={styles.summaryValue}>36,000원</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>인원 수</Text>
          <Text style={styles.summaryValue}>{dummyMembers.length}명</Text>
        </View>
        <View style={[styles.summaryRow, styles.summaryTotal]}>
          <Text style={styles.summaryTotalLabel}>1인당 부담액</Text>
          <Text style={styles.summaryTotalValue}>12,000원</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.historyButton}
        onPress={() => navigation.navigate('History')}
      >
        <Text style={styles.historyButtonText}>내역 보기</Text>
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
  eventCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  eventHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  eventIcon: {
    fontSize: 40,
    marginRight: 16,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  eventAmount: {
    fontSize: 24,
    fontWeight: '700',
    color: '#007AFF',
  },
  ruleBadge: {
    backgroundColor: '#e8f5e9',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  ruleBadgeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2e7d32',
  },
  resultSection: {
    marginBottom: 24,
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 8,
  },
  resultSubtitle: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 16,
  },
  membersList: {
    gap: 12,
  },
  memberCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  memberInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  memberAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  memberAvatarText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  memberName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
  },
  memberAmount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#007AFF',
  },
  summaryCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  summaryTotal: {
    borderBottomWidth: 0,
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 2,
    borderTopColor: '#007AFF',
  },
  summaryLabel: {
    fontSize: 16,
    color: '#666666',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
  },
  summaryTotalLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },
  summaryTotalValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#007AFF',
  },
  historyButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
  },
  historyButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});

