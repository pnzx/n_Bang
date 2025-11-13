import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface Friend {
  id: string;
  name: string;
  selected: boolean;
}

const dummyFriends: Friend[] = [
  { id: '1', name: '김철수', selected: false },
  { id: '2', name: '이영희', selected: false },
  { id: '3', name: '박민수', selected: false },
  { id: '4', name: '정수진', selected: false },
  { id: '5', name: '최동현', selected: false },
];

export default function GroupCreateScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [friends, setFriends] = useState<Friend[]>(dummyFriends);
  const [autoDutchEnabled, setAutoDutchEnabled] = useState(false);

  const toggleFriend = (id: string) => {
    setFriends(
      friends.map((friend) =>
        friend.id === id ? { ...friend, selected: !friend.selected } : friend
      )
    );
  };

  const selectedCount = friends.filter((f) => f.selected).length;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>친구 선택</Text>
        <Text style={styles.sectionSubtitle}>
          자동 더치 정산에 참여할 친구를 선택하세요
        </Text>

        <View style={styles.friendsList}>
          {friends.map((friend) => (
            <TouchableOpacity
              key={friend.id}
              style={[
                styles.friendItem,
                friend.selected && styles.friendItemSelected,
              ]}
              onPress={() => toggleFriend(friend.id)}
            >
              <View style={styles.friendContent}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {friend.name.charAt(0)}
                  </Text>
                </View>
                <Text style={styles.friendName}>{friend.name}</Text>
              </View>
              <View
                style={[
                  styles.checkbox,
                  friend.selected && styles.checkboxSelected,
                ]}
              >
                {friend.selected && <Text style={styles.checkmark}>✓</Text>}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {selectedCount > 0 && (
          <Text style={styles.selectedCount}>
            {selectedCount}명 선택됨
          </Text>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>정산 비율</Text>
        <TouchableOpacity style={styles.ratioButton}>
          <Text style={styles.ratioButtonText}>1/N (균등 분할)</Text>
          <Text style={styles.ratioButtonSubtext}>고정</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <View style={styles.toggleSection}>
          <View style={styles.toggleContent}>
            <Text style={styles.toggleTitle}>자동 더치</Text>
            <Text style={styles.toggleSubtitle}>
              결제 시 자동으로 정산됩니다
            </Text>
          </View>
          <Switch
            value={autoDutchEnabled}
            onValueChange={setAutoDutchEnabled}
            trackColor={{ false: '#e0e0e0', true: '#007AFF' }}
            thumbColor="#ffffff"
          />
        </View>
      </View>

      <TouchableOpacity
        style={[
          styles.createButton,
          selectedCount === 0 && styles.createButtonDisabled,
        ]}
        onPress={() => {
          if (selectedCount > 0) {
            navigation.navigate('AutoRule');
          }
        }}
        disabled={selectedCount === 0}
      >
        <Text style={styles.createButtonText}>그룹 생성</Text>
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
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 16,
  },
  friendsList: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    overflow: 'hidden',
  },
  friendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  friendItemSelected: {
    backgroundColor: '#f0f7ff',
  },
  friendContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  friendName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#cccccc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  selectedCount: {
    fontSize: 14,
    color: '#007AFF',
    marginTop: 12,
    fontWeight: '500',
  },
  ratioButton: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratioButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
  },
  ratioButtonSubtext: {
    fontSize: 14,
    color: '#666666',
  },
  toggleSection: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toggleContent: {
    flex: 1,
  },
  toggleTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  toggleSubtitle: {
    fontSize: 14,
    color: '#666666',
  },
  createButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    marginTop: 20,
  },
  createButtonDisabled: {
    backgroundColor: '#cccccc',
  },
  createButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});

