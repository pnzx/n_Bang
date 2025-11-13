import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import PaymentMethodScreen from './screens/PaymentMethodScreen';
import GroupCreateScreen from './screens/GroupCreateScreen';
import AutoRuleScreen from './screens/AutoRuleScreen';
import AutoSplitResultScreen from './screens/AutoSplitResultScreen';
import HistoryScreen from './screens/HistoryScreen';

export type RootStackParamList = {
  PaymentMethod: undefined;
  GroupCreate: undefined;
  AutoRule: undefined;
  AutoSplitResult: undefined;
  History: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator
        initialRouteName="PaymentMethod"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#ffffff',
          },
          headerTintColor: '#000000',
          headerTitleStyle: {
            fontWeight: '600',
          },
        }}
      >
        <Stack.Screen 
          name="PaymentMethod" 
          component={PaymentMethodScreen}
          options={{ title: '내 결제수단 연동' }}
        />
        <Stack.Screen 
          name="GroupCreate" 
          component={GroupCreateScreen}
          options={{ title: '자동 더치 그룹 만들기' }}
        />
        <Stack.Screen 
          name="AutoRule" 
          component={AutoRuleScreen}
          options={{ title: '자동 더치 규칙' }}
        />
        <Stack.Screen 
          name="AutoSplitResult" 
          component={AutoSplitResultScreen}
          options={{ title: '자동 더치 결과' }}
        />
        <Stack.Screen 
          name="History" 
          component={HistoryScreen}
          options={{ title: '이번주 자동 더치 내역' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

