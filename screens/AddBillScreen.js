// screens/AddBillScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function AddBillScreen({ navigation, route }) {
  const editingBill = route.params?.bill;

  const [name, setName] = useState(editingBill?.name || '');
  const [amount, setAmount] = useState(editingBill?.amount?.toString() || '');
  const [interval, setInterval] = useState(editingBill?.interval_days?.toString() || '30');
  const [dueDate, setDueDate] = useState(editingBill ? new Date(editingBill.next_due_date) : new Date());
  const [notes, setNotes] = useState(editingBill?.notes || '');
  const [showPicker, setShowPicker] = useState(false);

  const saveBill = async () => {
    if (!name || !amount) return;

    const stored = await AsyncStorage.getItem('bills');
    const bills = stored ? JSON.parse(stored) : [];

    if (editingBill) {
      // Edit existing bill
      const updated = bills.map(b => {
        if (b.id === editingBill.id) {
          return {
            ...b,
            name,
            amount: parseFloat(amount),
            interval_days: parseInt(interval),
            next_due_date: dueDate.toISOString().split('T')[0],
            notes
          };
        }
        return b;
      });
      await AsyncStorage.setItem('bills', JSON.stringify(updated));
    } else {
      // Add new bill
      const newBill = {
        id: Date.now().toString(),
        name,
        amount: parseFloat(amount),
        interval_days: parseInt(interval),
        next_due_date: dueDate.toISOString().split('T')[0],
        notes,
        active: true
      };
      bills.push(newBill);
      await AsyncStorage.setItem('bills', JSON.stringify(bills));
    }

    navigation.goBack();
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Bill Name</Text>
      <TextInput value={name} onChangeText={setName} style={{ borderWidth: 1, marginBottom: 15, padding: 8 }} />

      <Text>Amount</Text>
      <TextInput
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 15, padding: 8 }}
      />

      <Text>Interval (days)</Text>
      <TextInput
        value={interval}
        onChangeText={setInterval}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 15, padding: 8 }}
      />

      <Text>Next Due Date</Text>
      <Button title={dueDate.toISOString().split('T')[0]} onPress={() => setShowPicker(true)} />

      {showPicker && (
        <DateTimePicker
          value={dueDate}
          mode="date"
          display="calendar"
          onChange={(e, d) => {
            setShowPicker(false);
            if (d) setDueDate(d);
          }}
        />
      )}

      <Text>Notes</Text>
      <TextInput
        value={notes}
        onChangeText={setNotes}
        style={{ borderWidth: 1, marginBottom: 15, padding: 8 }}
      />

      <Button title="Save Bill" onPress={saveBill} />
    </View>
  );
}
