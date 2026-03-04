import React, { useEffect, useState } from 'react';
import { View, Text, Button, FlatList, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function BillsScreen({ navigation }) {
  const [bills, setBills] = useState([]);

  const loadBills = async () => {
    const stored = await AsyncStorage.getItem('bills');
    const list = stored ? JSON.parse(stored) : [];
    setBills(list.filter(b => b.active));
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadBills);
    return unsubscribe;
  }, [navigation]);

  const handleAdvance = async (id) => {
    const updated = bills.map(b => {
      if (b.id === id) {
        const nextDate = new Date(b.next_due_date);
        nextDate.setDate(nextDate.getDate() + (b.interval_days || 30));
        return { ...b, next_due_date: nextDate.toISOString().split('T')[0] };
      }
      return b;
    });
    await AsyncStorage.setItem('bills', JSON.stringify(updated));
    loadBills();
  };

  const handleDelete = (id) => {
    Alert.alert(
      'Delete Bill',
      'Are you sure you want to delete this bill?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const updated = bills.filter(b => b.id !== id);
            await AsyncStorage.setItem('bills', JSON.stringify(updated));
            loadBills();
          }
        }
      ]
    );
  };

  const daysLeft = (dateStr) => {
    const today = new Date();
    const due = new Date(dateStr);
    return Math.ceil((due - today) / (1000 * 60 * 60 * 24));
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Button
        title="➕ Add Bill"
        onPress={() => navigation.navigate('AddBill')}
      />

      <FlatList
        data={bills.sort((a, b) => new Date(a.next_due_date) - new Date(b.next_due_date))}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.billRow}
            onPress={() => navigation.navigate('AddBill', { bill: item })}
          >
            <View>
              <Text style={styles.billName}>{item.name}</Text>
              <Text>Amount: ${item.amount}</Text>
              <Text>Next Due: {item.next_due_date} ({daysLeft(item.next_due_date)} days left)</Text>
              {item.notes ? <Text>Notes: {item.notes}</Text> : null}
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Button title="Paid" onPress={() => handleAdvance(item.id)} />
              <Button title="X" color="red" onPress={() => handleDelete(item.id)} />
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderRadius: 8,
    marginVertical: 8,
    backgroundColor: '#f5f5f5'
  },
  billName: {
    fontWeight: 'bold',
    fontSize: 16
  }
});
