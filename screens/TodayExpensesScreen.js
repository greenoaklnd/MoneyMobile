import React, { useEffect, useState, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Modal,
  StyleSheet,
  Button,
  FlatList,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';

const formatDate = (d) => d.toISOString().split('T')[0];

export default function TodayExpensesScreen({ navigation }) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [allExpenses, setAllExpenses] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [showDatePicker, setShowDatePicker] = useState(false);

  // Edit modal state
  const [editing, setEditing] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    loadExpenses();
  }, []);

  useEffect(() => {
    filterByDate();
  }, [selectedDate, allExpenses]);

  const loadExpenses = async () => {
    const stored = await AsyncStorage.getItem('expenses');
    const list = stored ? JSON.parse(stored) : [];
    setAllExpenses(list);
  };

  const filterByDate = () => {
    const dateStr = formatDate(selectedDate);
    const filtered = allExpenses.filter(e => e.date === dateStr);
    setExpenses(filtered);
  };

  // ✅ derive categories safely from stored data
  const categories = useMemo(() => {
    return Array.from(new Set(allExpenses.map(e => e.category)));
  }, [allExpenses]);

  const saveEditedExpense = async () => {
    const updated = allExpenses.map(e =>
      e === editing.original ? editing.updated : e
    );

    await AsyncStorage.setItem('expenses', JSON.stringify(updated));
    setAllExpenses(updated);
    setModalVisible(false);
    setEditing(null);
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      {/* DATE SELECTOR */}
      <TouchableOpacity
        style={styles.dateButton}
        onPress={() => setShowDatePicker(true)}
      >
        <Text style={styles.dateText}>📅 {formatDate(selectedDate)}</Text>
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={selectedDate}
          mode="date"
          display="calendar"
          onChange={(e, d) => {
            setShowDatePicker(false);
            if (d) setSelectedDate(d);
          }}
        />
      )}

      {/* EXPENSE LIST */}
      <FlatList
        data={expenses}
        keyExtractor={(_, index) => index.toString()}
        contentContainerStyle={{ paddingBottom: 30 }}
        ListEmptyComponent={
          <Text style={{ marginTop: 20, color: '#666' }}>
            No expenses for this day
          </Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.expenseCard}
            onPress={() => {
              setEditing({
                original: item,
                updated: { ...item },
              });
              setModalVisible(true);
            }}
          >
            <Text style={styles.bold}>{item.category}</Text>
            <Text>{item.description}</Text>
            <Text>${item.amount.toFixed(2)}</Text>
          </TouchableOpacity>
        )}
      />

      {/* ADD EXPENSE */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() =>
          navigation.navigate('AddExpense', {
            date: selectedDate.toISOString(),
          })
        }
      >
        <Text style={styles.addButtonText}>➕ Add Expense for This Day</Text>
      </TouchableOpacity>

      {/* EDIT MODAL */}
      <Modal visible={modalVisible} animationType="slide">
        {editing && (
          <View style={{ padding: 20 }}>
            <Text style={styles.modalTitle}>Edit Expense</Text>

            {/* CATEGORY */}
            <Text>Category</Text>
            <Picker
              selectedValue={editing.updated.category}
              onValueChange={(v) =>
                setEditing({
                  ...editing,
                  updated: { ...editing.updated, category: v },
                })
              }
            >
              {categories.map((c) => (
                <Picker.Item key={c} label={c} value={c} />
              ))}
            </Picker>

            {/* AMOUNT */}
            <Text>Amount</Text>
            <TextInput
              value={String(editing.updated.amount)}
              keyboardType="numeric"
              onChangeText={(v) =>
                setEditing({
                  ...editing,
                  updated: {
                    ...editing.updated,
                    amount: parseFloat(v) || 0,
                  },
                })
              }
              style={styles.input}
            />

            {/* DESCRIPTION */}
            <Text>Description</Text>
            <TextInput
              value={editing.updated.description}
              onChangeText={(v) =>
                setEditing({
                  ...editing,
                  updated: { ...editing.updated, description: v },
                })
              }
              style={styles.input}
            />

            {/* DATE */}
            <TouchableOpacity
              style={styles.dateButton}
              onPress={() => setShowDatePicker(true)}
            >
              <Text>📅 {editing.updated.date}</Text>
            </TouchableOpacity>

            {showDatePicker && (
              <DateTimePicker
                value={new Date(editing.updated.date)}
                mode="date"
                display="calendar"
                onChange={(e, d) => {
                  setShowDatePicker(false);
                  if (d) {
                    setEditing({
                      ...editing,
                      updated: {
                        ...editing.updated,
                        date: formatDate(d),
                      },
                    });
                  }
                }}
              />
            )}

            <Button title="Save Changes" onPress={saveEditedExpense} />
            <Button
              title="Cancel"
              color="gray"
              onPress={() => setModalVisible(false)}
            />
          </View>
        )}
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  dateButton: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 6,
    marginBottom: 15,
  },
  dateText: {
    fontWeight: 'bold',
  },
  expenseCard: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 6,
    marginBottom: 10,
  },
  bold: {
    fontWeight: 'bold',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    padding: 8,
    marginBottom: 10,
  },
  addButton: {
    padding: 14,
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    marginTop: 10,
  },
  addButtonText: {
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
