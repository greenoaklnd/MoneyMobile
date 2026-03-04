import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './screens/HomeScreen';
import AddExpenseScreen from './screens/AddExpenseScreen';
import ExpensesScreen from './screens/ExpensesScreen';
import ExportScreen from './screens/ExportScreen';
import CategoriesScreen from './screens/CategoriesScreen';
import CategoryExpensesScreen from './screens/CategoryExpensesScreen';
import TodayExpensesScreen from './screens/TodayExpensesScreen';
import WeekExpensesScreen from './screens/WeekExpensesScreen';
import BillsScreen from './screens/BillsScreen';
import AddBillScreen from './screens/AddBillScreen';
import AddWishlistScreen from './screens/AddWishlistScreen';
import WishlistScreen from './screens/WishlistScreen';


const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen
          name="AddExpense"
          component={AddExpenseScreen}
          options={{ title: 'Add Expense' }}
        />
        <Stack.Screen
          name="Expenses"
          component={ExpensesScreen}
          options={{ title: 'View Expenses' }}
        />
        <Stack.Screen
          name="Export"
          component={ExportScreen}
          options={{ title: 'Export Expenses' }}
        />
        <Stack.Screen
          name="Categories"
          component={CategoriesScreen}
          options={{ title: 'Categories' }}
        />
        <Stack.Screen
          name="CategoryExpenses"
          component={CategoryExpensesScreen}
          options={({ route }) => ({
            title: route.params.category,
          })}
        />

        <Stack.Screen
          name="TodayExpenses"
          component={TodayExpensesScreen}
          options={{ title: "Today's Expenses" }}
        />

        <Stack.Screen
          name="WeekExpenses"
          component={WeekExpensesScreen}
          options={{ title: 'Week View' }}
        />

        <Stack.Screen
          name="Bills"
          component={BillsScreen}
        />
        <Stack.Screen
          name="AddBill"
          component={AddBillScreen}
        />

       <Stack.Screen
        name="Wishlist"
        component={WishlistScreen} />

      <Stack.Screen
       name="AddWishlist"
       component={AddWishlistScreen} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
