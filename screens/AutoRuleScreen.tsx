import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Switch,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const dummyGroups = ['우리 팀'];

export default function AutoRuleScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [minAmount, setMinAmount] = useState('10000');
  const [selectedLocation, setSelectedLocation] = useState('학교 근처');
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedGroup, setSelectedGroup] = useState(dummyGroups[0]);
  const [autoApplyEnabled, setAutoApplyEnabled] = useState(false);

  const timeOptions = ['점심', '저녁'];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>최소 결제 금액</Text>
        <Text style={styles.sectionSubtitle}>
          이 금액 이상일 때만 자동 더치가 적용됩니다
        </Text>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={minAmount}
            onChangeText={setMinAmount}
            keyboardType="numeric"
            placeholder="10000"
            placeholderTextColor="#999999"
          />
          <Text style={styles.inputSuffix}>원</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>위치</Text>
        <TouchableOpacity
          style={styles.locationButton}
          onPress={() => {
            // 더미 동작
            console.log('위치 선택');
          }}
        >
          <Text style={styles.locationButtonText}>{selectedLocation}</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>시간대</Text>
        <View style={styles.chipContainer}>
          {timeOptions.map((time) => (
            <TouchableOpacity
              key={time}
              style={[
                styles.chip,
                selectedTime === time && styles.chipSelected,
              ]}
              onPress={() => setSelectedTime(time === selectedTime ? null : time)}
            >
              <Text
                style={[
                  styles.chipText,
                  selectedTime === time && styles.chipTextSelected,
                ]}
              >
                {time}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>적용 그룹</Text>
        <TouchableOpacity
          style={styles.dropdownButton}
          onPress={() => {
            // 더미 동작
            console.log('그룹 선택');
          }}
        >
          <Text style={styles.dropdownText}>{selectedGroup}</Text>
          <Text style={styles.arrow}>▼</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <View style={styles.toggleSection}>
          <View style={styles.toggleContent}>
            <Text style={styles.toggleTitle}>자동 더치 적용</Text>
            <Text style={styles.toggleSubtitle}>
              규칙에 맞는 결제 시 자동으로 정산됩니다
            </Text>
          </View>
          <Switch
            value={autoApplyEnabled}
            onValueChange={setAutoApplyEnabled}
            trackColor={{ false: '#e0e0e0', true: '#007AFF' }}
            thumbColor="#ffffff"
          />
        </View>
      </View>

      <TouchableOpacity
        style={styles.applyButton}
        onPress={() => navigation.navigate('AutoSplitResult')}
      >
        <Text style={styles.applyButtonText}>규칙 저장</Text>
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
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  input: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },
  inputSuffix: {
    fontSize: 16,
    color: '#666666',
    marginLeft: 8,
  },
  locationButton: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  locationButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
  },
  arrow: {
    fontSize: 20,
    color: '#cccccc',
    fontWeight: '300',
  },
  chipContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  chip: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  chipSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  chipText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#666666',
  },
  chipTextSelected: {
    color: '#ffffff',
  },
  dropdownButton: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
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
  applyButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    marginTop: 20,
  },
  applyButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});

