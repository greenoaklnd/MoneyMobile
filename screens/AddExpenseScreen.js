import React, { useState } from 'react';
import { View, Text, TextInput, Button, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';

const categories = ["groceries", "bills", "personal", "doggy", "takeout", "house", "car", "misc", "mercy","cafe","guests","health"];

// Helper to format date nicely
const formatDate = (date) => {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return date.toLocaleDateString(undefined, options); // e.g., "Dec 25, 2025"
};

export default function AddExpenseScreen({ navigation, route }) {
  const initialDate =
    route?.params?.date ? new Date(route.params.date) : new Date();

  const [category, setCategory] = useState(categories[0]);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(initialDate);
  const [showPicker, setShowPicker] = useState(false);


  // Save expense to AsyncStorage
  const saveExpense = async () => {
    if (!category || !amount) return;

    const newExpense = {
      category,
      description,
      amount: parseFloat(amount),
      date: date.toISOString().split('T')[0], // ISO format
    };

    const stored = await AsyncStorage.getItem('expenses');
    const expenses = stored ? JSON.parse(stored) : [];
    expenses.push(newExpense);
    await AsyncStorage.setItem('expenses', JSON.stringify(expenses));

    navigation.goBack();
  };

  // Show date picker
  const showDatePicker = () => {
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: date,
        onChange: (event, selectedDate) => {
          if (event.type === 'set' && selectedDate) setDate(selectedDate);
        },
        mode: 'date',
        is24Hour: true,
      });
    } else {
      setShowPicker(true); // iOS inline picker
    }
  };

  // iOS inline picker change
  const onChangeIOS = (event, selectedDate) => {
    setShowPicker(false); // hide picker after selection
    if (selectedDate) setDate(selectedDate);
  };

  const fieldContainerStyle = { marginBottom: 20 };

  return (
    <View style={{ padding: 20 }}>
      {/* Category */}
      <View style={fieldContainerStyle}>
        <Text>Category</Text>
        <View
          style={{
            borderWidth: 1,
            borderColor: 'black',
            borderRadius: 4,
            overflow: 'hidden',
            marginTop: 5,
          }}
        >
          <Picker
            selectedValue={category}
            onValueChange={(itemValue) => setCategory(itemValue)}
            style={{ color: 'black' }}
          >
            {categories.map((cat) => (
              <Picker.Item label={cat} value={cat} key={cat} />
            ))}
          </Picker>
        </View>
      </View>

      {/* Amount */}
      <View style={fieldContainerStyle}>
        <Text>Amount</Text>
        <TextInput
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
          style={{ borderWidth: 1, borderColor: 'black', padding: 8, marginTop: 5 }}
        />
      </View>

      {/* Description */}
      <View style={fieldContainerStyle}>
        <Text>Description</Text>
        <TextInput
          value={description}
          onChangeText={setDescription}
          style={{ borderWidth: 1, borderColor: 'black', padding: 8, marginTop: 5 }}
        />
      </View>

      {/* Date */}
      <View style={fieldContainerStyle}>
        <Text>Date</Text>
        <Button title={formatDate(date)} onPress={showDatePicker} />
        {Platform.OS === 'ios' && showPicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display="spinner"
            onChange={onChangeIOS}
          />
        )}
      </View>

      {/* Save Button */}
      <Button title="Save Expense" onPress={saveExpense} />
    </View>
  );
}
