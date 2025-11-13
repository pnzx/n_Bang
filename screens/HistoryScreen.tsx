import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

interface HistoryItem {
  id: string;
  date: string;
  place: string;
  totalAmount: number;
  myAmount: number;
}

const dummyHistory: HistoryItem[] = [
  {
    id: '1',
    date: '2024.01.15',
    place: '카페',
    totalAmount: 36000,
    myAmount: 12000,
  },
  {
    id: '2',
    date: '2024.01.14',
    place: '식당',
    totalAmount: 80000,
    myAmount: 20000,
  },
  {
    id: '3',
    date: '2024.01.12',
    place: '편의점',
    totalAmount: 15000,
    myAmount: 5000,
  },
];

export default function HistoryScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>이번주 자동 더치 내역</Text>
        <Text style={styles.headerSubtitle}>
          총 {dummyHistory.length}건의 자동 정산이 완료되었습니다
        </Text>
      </View>

      <View style={styles.historyList}>
        {dummyHistory.map((item) => (
          <View key={item.id} style={styles.historyCard}>
            <View style={styles.historyHeader}>
              <View style={styles.historyLeft}>
                <Text style={styles.historyDate}>{item.date}</Text>
                <Text style={styles.historyPlace}>{item.place}</Text>
              </View>
              <View style={styles.historyRight}>
                <Text style={styles.historyTotalAmount}>
                  {item.totalAmount.toLocaleString()}원
                </Text>
                <Text style={styles.historyTotalLabel}>총 금액</Text>
              </View>
            </View>
            <View style={styles.historyFooter}>
              <View style={styles.myAmountBadge}>
                <Text style={styles.myAmountLabel}>내 부담액</Text>
                <Text style={styles.myAmountValue}>
                  {item.myAmount.toLocaleString()}원
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      {dummyHistory.length === 0 && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📋</Text>
          <Text style={styles.emptyText}>아직 자동 더치 내역이 없습니다</Text>
        </View>
      )}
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
  header: {
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666666',
  },
  historyList: {
    gap: 16,
  },
  historyCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  historyLeft: {
    flex: 1,
  },
  historyDate: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 4,
  },
  historyPlace: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },
  historyRight: {
    alignItems: 'flex-end',
  },
  historyTotalAmount: {
    fontSize: 20,
    fontWeight: '700',
    color: '#007AFF',
    marginBottom: 4,
  },
  historyTotalLabel: {
    fontSize: 12,
    color: '#999999',
  },
  historyFooter: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  myAmountBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f7ff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  myAmountLabel: {
    fontSize: 14,
    color: '#666666',
    marginRight: 8,
  },
  myAmountValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#007AFF',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    color: '#999999',
  },
});

