import React, { useState } from 'react';
import { View, Text, TextInput, Button, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';

const categories = ["groceries", "bills", "personal", "doggy", "takeout", "house", "car", "misc", "health"];

export default function AddExpenseScreen({ navigation }) {
  const [category, setCategory] = useState(categories[0]);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  const saveExpense = async () => {
    if (!category || !amount) return;

    const newExpense = {
      category,
      description,
      amount: parseFloat(amount),
      date: date.toISOString().split('T')[0], // YYYY-MM-DD
    };

    const stored = await AsyncStorage.getItem('expenses');
    const expenses = stored ? JSON.parse(stored) : [];
    expenses.push(newExpense);
    await AsyncStorage.setItem('expenses', JSON.stringify(expenses));

    navigation.goBack();
  };

  const showDatePicker = () => setShowPicker(true);
  const onChange = (event, selectedDate) => {
    setShowPicker(Platform.OS === 'ios'); // keep open on iOS
    if (selectedDate) setDate(selectedDate);
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Category</Text>
      <Picker
        selectedValue={category}
        onValueChange={(itemValue) => setCategory(itemValue)}
        style={{ borderWidth: 1, marginBottom: 10 }}
      >
        {categories.map((cat) => (
          <Picker.Item label={cat} value={cat} key={cat} />
        ))}
      </Picker>

      <Text>Description</Text>
      <TextInput
        value={description}
        onChangeText={setDescription}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />

      <Text>Amount</Text>
      <TextInput
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />

      <Text>Date</Text>
      <Button title={date.toISOString().split('T')[0]} onPress={showDatePicker} />

      {showPicker && (
        <DateTimePicker value={date} mode="date" display="default" onChange={onChange} />
      )}

      <Button title="Save Expense" onPress={saveExpense} />
    </View>
  );
}
