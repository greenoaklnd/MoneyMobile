// screens/HomeScreen.js
import React from 'react';
import { View, Button } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={{ padding: 20 }}>
      <Button title="Add Expense" onPress={() => navigation.navigate('AddExpense')} />
      <Button title="View Expenses" onPress={() => navigation.navigate('Expenses')} />
      <Button title="Export Expenses" onPress={() => navigation.navigate('Export')} />
    </View>
  );
}
