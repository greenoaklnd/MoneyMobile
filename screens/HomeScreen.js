import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Add Expense */}
      <TouchableOpacity
        style={styles.circleButton}
        onPress={() => navigation.navigate('AddExpense')}
      >
        <Text style={styles.circleText}>💰{'\n'}Add Expense</Text>
      </TouchableOpacity>

      {/* Today's Expenses */}
      <TouchableOpacity
        style={styles.circleButton}
        onPress={() => navigation.navigate('TodayExpenses')}
      >
        <Text style={styles.circleText}>📅{'\n'}Today</Text>
      </TouchableOpacity>

      {/* Week View */}
      <TouchableOpacity
        style={styles.circleButton}
        onPress={() => navigation.navigate('WeekExpenses')}
      >
        <Text style={styles.circleText}>🗓️{'\n'}Week View</Text>
      </TouchableOpacity>

      {/* Categories */}
      <TouchableOpacity
        style={styles.circleButton}
        onPress={() => navigation.navigate('Categories')}
      >
        <Text style={styles.circleText}>📂{'\n'}Categories</Text>
      </TouchableOpacity>

      {/* View Expenses */}
      <TouchableOpacity
        style={styles.circleButton}
        onPress={() => navigation.navigate('Expenses')}
      >
        <Text style={styles.circleText}>📊{'\n'}Expenses</Text>
      </TouchableOpacity>

      <TouchableOpacity
              style={styles.circleButton}
              onPress={() => navigation.navigate('Bills')}
            >
              <Text style={styles.circleText}>📅{'\n'}Bills</Text>
            </TouchableOpacity>

      <TouchableOpacity
              style={styles.circleButton}
              onPress={() => navigation.navigate('Wishlist')}
            >
              <Text style={styles.circleText}>📊{'\n'}Wishlist</Text>
            </TouchableOpacity>
      {/* Export */}
      <TouchableOpacity
        style={styles.circleButton}
        onPress={() => navigation.navigate('Export')}
      >
        <Text style={styles.circleText}>📤{'\n'}Export</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    paddingVertical: 30,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  circleButton: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 12,
    borderWidth: 1,
    borderColor: '#000',
  },
  circleText: {
    textAlign: 'center',
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
    lineHeight: 22,
  },
});
