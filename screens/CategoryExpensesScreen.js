import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const getMonthKey = (dateStr) => {
  const d = new Date(dateStr);
  return `${d.getFullYear()}-${d.getMonth() + 1}`;
};

const getMonthLabel = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleString('default', { month: 'long', year: 'numeric' });
};

const getWeekOfMonth = (dateStr) => {
  const d = new Date(dateStr);
  return Math.ceil(d.getDate() / 7);
};

export default function CategoryExpensesScreen({ route }) {
  const { category } = route.params;
  const [expenses, setExpenses] = useState({});

  useEffect(() => {
    const load = async () => {
      const stored = await AsyncStorage.getItem('expenses');
      const list = stored ? JSON.parse(stored) : [];
      const filtered = list.filter((e) => e.category === category);

      const grouped = {};

      filtered.forEach((e) => {
        const monthKey = getMonthKey(e.date);
        const monthLabel = getMonthLabel(e.date);
        const week = getWeekOfMonth(e.date);

        if (!grouped[monthKey]) {
          grouped[monthKey] = { label: monthLabel, weeks: {} };
        }

        if (!grouped[monthKey].weeks[week]) {
          grouped[monthKey].weeks[week] = [];
        }

        grouped[monthKey].weeks[week].push(e);
      });

      setExpenses(grouped);
    };

    load();
  }, [category]);

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
    >
      {Object.keys(expenses)
        .sort((a, b) => {
          const [yearA, monthA] = a.split('-').map(Number);
          const [yearB, monthB] = b.split('-').map(Number);
          return new Date(yearB, monthB - 1) - new Date(yearA, monthA - 1);
        })
        .map((monthKey) => {
          const month = expenses[monthKey];

          return (
            <View key={monthKey} style={{ marginBottom: 30 }}>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: 'bold',
                  borderBottomWidth: 2,
                  paddingBottom: 5,
                  marginBottom: 10,
                }}
              >
                {month.label}
              </Text>

              {Object.keys(month.weeks)
                .sort((a, b) => b - a)
                .map((week) => (
                  <View key={week} style={{ marginBottom: 15 }}>
                    <Text
                      style={{
                        fontWeight: 'bold',
                        marginBottom: 5,
                        color: '#555',
                      }}
                    >
                      Week {week}
                    </Text>

                    {month.weeks[week].map((item, i) => (
                      <View
                        key={i}
                        style={{
                          paddingVertical: 6,
                          paddingLeft: 10,
                          borderLeftWidth: 2,
                          marginBottom: 5,
                        }}
                      >
                        <Text>{item.date}</Text>
                        <Text>{item.description}</Text>
                        <Text>${item.amount.toFixed(2)}</Text>
                      </View>
                    ))}
                  </View>
                ))}
            </View>
          );
        })}
    </ScrollView>
  );
}
