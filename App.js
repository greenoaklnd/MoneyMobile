// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './screens/HomeScreen';
import AddExpenseScreen from './screens/AddExpenseScreen';
import ExpensesScreen from './screens/ExpensesScreen';
import ExportScreen from './screens/ExportScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="AddExpense" component={AddExpenseScreen} options={{ title: 'Add Expense' }} />
        <Stack.Screen name="Expenses" component={ExpensesScreen} options={{ title: 'All Expenses' }} />
        <Stack.Screen name="Export" component={ExportScreen} options={{ title: 'Export Expenses' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
