// screens/ExportScreen.js
import React, { useState } from 'react';
import {
  View,
  Button,
  Alert,
  Text,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RNFS from 'react-native-fs';
import DateTimePicker from '@react-native-community/datetimepicker';
import Share from 'react-native-share';

const formatDate = (date) => date.toISOString().split('T')[0];

export default function ExportScreen() {
  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());
  const [pickerType, setPickerType] = useState(null); // 'from' | 'to'

  const exportToCSV = async () => {
    if (fromDate > toDate) {
      Alert.alert('Invalid date range', 'From date must be before To date.');
      return;
    }

    const stored = await AsyncStorage.getItem('expenses');
    const expenses = stored ? JSON.parse(stored) : [];

    const filtered = expenses.filter((e) => {
      const d = new Date(e.date);
      return d >= fromDate && d <= toDate;
    });

    if (filtered.length === 0) {
      Alert.alert('No expenses', 'No expenses found in this date range.');
      return;
    }

    // Convert to CSV
    const header = 'Date,Category,Description,Amount\n';
    const rows = filtered
      .map(
        (e) =>
          `${e.date},${e.category},"${e.description}",${e.amount}`
      )
      .join('\n');

    const csv = header + rows;
    const filename = `expenses-${formatDate(fromDate)}-to-${formatDate(toDate)}.csv`;
    const path = `${RNFS.DownloadDirectoryPath}/${filename}`;

    try {
      // Write CSV file
      await RNFS.writeFile(path, csv, 'utf8');

      // Share the file
      await Share.open({
        url: 'file://' + path,
        type: 'text/csv',
        filename,
      });

      Alert.alert('Export successful ✅', `Saved and ready to share:\n${filename}`);
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Could not export the CSV file.');
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>Export date range</Text>

      {/* FROM DATE */}
      <Button
        title={`From: ${formatDate(fromDate)}`}
        onPress={() => setPickerType('from')}
      />

      <View style={{ height: 10 }} />

      {/* TO DATE */}
      <Button
        title={`To: ${formatDate(toDate)}`}
        onPress={() => setPickerType('to')}
      />

      {pickerType && (
        <DateTimePicker
          value={pickerType === 'from' ? fromDate : toDate}
          mode="date"
          display={Platform.OS === 'android' ? 'calendar' : 'spinner'}
          onChange={(event, date) => {
            setPickerType(null);
            if (!date) return;
            pickerType === 'from' ? setFromDate(date) : setToDate(date);
          }}
        />
      )}

      <View style={{ marginTop: 30 }}>
        <Button title="Export to CSV & Share" onPress={exportToCSV} />
      </View>
    </View>
  );
}
