import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function CategoriesScreen({ navigation }) {
  const [categories, setCategories] = useState([]);
  const [totals, setTotals] = useState({});

  useEffect(() => {
    const loadData = async () => {
      const stored = await AsyncStorage.getItem('expenses');
      const expenses = stored ? JSON.parse(stored) : [];

      const now = new Date();
      const currentMonth = now.getMonth();
      const currentYear = now.getFullYear();

      // ✅ get unique categories from expenses
      const uniqueCategories = [...new Set(expenses.map(e => e.category))];

      const newTotals = {};

      uniqueCategories.forEach((cat) => {
        const monthlyExpenses = expenses.filter((e) => {
          const d = new Date(e.date);
          return (
            e.category === cat &&
            d.getMonth() === currentMonth &&
            d.getFullYear() === currentYear
          );
        });

        newTotals[cat] = monthlyExpenses.reduce(
          (sum, e) => sum + e.amount,
          0
        );
      });

      setCategories(uniqueCategories);
      setTotals(newTotals);
    };

    loadData();
  }, []);

  const screenWidth = Dimensions.get('window').width;
  const boxMargin = 10;
  const boxesPerRow = 3;
  const boxWidth = (screenWidth - boxMargin * (boxesPerRow + 1)) / boxesPerRow;

  return (
    <View style={styles.container}>
      {categories.map((cat) => (
        <TouchableOpacity
          key={cat}
          style={[
            styles.box,
            { width: boxWidth, height: boxWidth, margin: boxMargin / 2 },
          ]}
          onPress={() =>
            navigation.navigate('CategoryExpenses', { category: cat })
          }
        >
          <Text style={styles.boxText}>{cat}</Text>
          <Text style={styles.totalText}>
            ${totals[cat]?.toFixed(2) || '0.00'}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    padding: 10,
    backgroundColor: '#fff',
  },
  box: {
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
  },
  boxText: {
    fontWeight: 'bold',
    textTransform: 'capitalize',
    fontSize: 14,
    marginBottom: 5,
    textAlign: 'center',
  },
  totalText: {
    fontWeight: 'bold',
    color: '#333',
    fontSize: 14,
  },
});
