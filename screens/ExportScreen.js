// screens/ExportScreen.js
import React from 'react';
import { View, Button, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RNFS from 'react-native-fs';

export default function ExportScreen() {
  const exportToCSV = async () => {
    const stored = await AsyncStorage.getItem('expenses');
    const expenses = stored ? JSON.parse(stored) : [];

    if (expenses.length === 0) return Alert.alert("No expenses to export");

    // Convert to CSV
    const header = "Date,Category,Description,Amount\n";
    const rows = expenses.map(e => `${e.date},${e.category},${e.description},${e.amount}`).join("\n");
    const csv = header + rows;

    // Save file
    const path = RNFS.DownloadDirectoryPath + '/expenses.csv';
    await RNFS.writeFile(path, csv, 'utf8');

    Alert.alert(`CSV saved to ${path}`);
  };

  return (
    <View style={{ padding: 20 }}>
      <Button title="Export Expenses to CSV" onPress={exportToCSV} />
    </View>
  );
}
