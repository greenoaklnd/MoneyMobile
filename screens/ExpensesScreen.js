// screens/ExpensesScreen.js
import React, { useEffect, useState } from 'react';
import { View, FlatList, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function ExpensesScreen() {
  const [expenses, setExpenses] = useState([]);
  useEffect(() => {
    const loadExpenses = async () => {
      const stored = await AsyncStorage.getItem('expenses');
      const list = stored ? JSON.parse(stored) : [];
      const sorted = list.sort((a, b) => new Date(b.date) - new Date(a.date));
      setExpenses(list);
    };
    loadExpenses();
  }, []);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={expenses}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <View style={{ paddingVertical: 10, borderBottomWidth: 1 }}>
            <Text>{item.date} - {item.category}</Text>
            <Text>{item.description}</Text>
            <Text>${item.amount.toFixed(2)}</Text>
          </View>
        )}
      />
    </View>
  );
}
