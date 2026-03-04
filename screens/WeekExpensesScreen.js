import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const normalizeDate = (d) => {
  const date = new Date(d);
  date.setHours(0, 0, 0, 0);
  return date.toISOString().split('T')[0];
};

const getStartOfWeek = (date) => {
  const d = new Date(date);
  const day = d.getDay(); // 0 = Sun
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Monday start
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d;
};

const getWeekDays = (start) => {
  return [...Array(7)].map((_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });
};

export default function WeekViewScreen({ navigation }) {
  const [expenses, setExpenses] = useState([]);
  const [weekStart, setWeekStart] = useState(getStartOfWeek(new Date()));

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    const stored = await AsyncStorage.getItem('expenses');
    setExpenses(stored ? JSON.parse(stored) : []);
  };

  const expensesForDate = (date) => {
    const target = normalizeDate(date);
    return expenses.filter(
      (e) => normalizeDate(e.date) === target
    );
  };

  const weekDays = getWeekDays(weekStart);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Week View</Text>

      {weekDays.map((day) => {
        const dayExpenses = expensesForDate(day);

        return (
          <View key={day.toISOString()} style={styles.daySection}>
            <Text style={styles.dayTitle}>
              {day.toLocaleDateString(undefined, {
                weekday: 'long',
                month: 'short',
                day: 'numeric',
              })}
            </Text>

            {dayExpenses.length === 0 ? (
              <Text style={styles.empty}>No expenses</Text>
            ) : (
              dayExpenses.map((item, i) => (
                <TouchableOpacity
                  key={i}
                  style={styles.expenseCard}
                  onPress={() =>
                    navigation.navigate('AddExpense', {
                      editExpense: item,
                    })
                  }
                >
                  <Text style={styles.amount}>
                    ${Number(item.amount).toFixed(2)}
                  </Text>
                  <Text>{item.description}</Text>
                  <Text style={styles.meta}>{item.category}</Text>
                </TouchableOpacity>
              ))
            )}
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  daySection: {
    marginBottom: 25,
  },
  dayTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    borderBottomWidth: 1,
    paddingBottom: 4,
  },
  empty: {
    fontStyle: 'italic',
    color: '#777',
    paddingLeft: 10,
  },
  expenseCard: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#f9f9f9',
  },
  amount: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  meta: {
    color: '#555',
    fontSize: 12,
  },
});
