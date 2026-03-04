// HomeTabs.js
import * as React from 'react';
import { BottomNavigation, Text } from 'react-native-paper';

const ExpensesRoute = () => <ExpensesScreen />;
const ExportRoute = () => <ExportScreen />;

export default function HomeTabs() {
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: 'expenses', title: 'Expenses', icon: 'cash' },
    { key: 'export', title: 'Export', icon: 'upload' },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    expenses: ExpensesRoute,
    export: ExportRoute,
  });

  return (
    <BottomNavigation
      navigationState={{ index, routes }}
      onIndexChange={setIndex}
      renderScene={renderScene}
    />
  );
}
