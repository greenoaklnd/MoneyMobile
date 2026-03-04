import AsyncStorage from '@react-native-async-storage/async-storage';

export const getBills = async () => {
  const stored = await AsyncStorage.getItem('bills');
  return stored ? JSON.parse(stored) : [];
};

export const saveBills = async (bills) => {
  await AsyncStorage.setItem('bills', JSON.stringify(bills));
};

export const addBill = async (bill) => {
  const bills = await getBills();
  bills.push(bill);
  await saveBills(bills);
};

export const advanceBill = async (id) => {
  const bills = await getBills();
  const updated = bills.map(bill => {
    if (bill.id === id) {
      const nextDate = new Date(bill.next_due_date);
      nextDate.setDate(nextDate.getDate() + bill.interval_days);
      return { ...bill, next_due_date: nextDate.toISOString().split('T')[0] };
    }
    return bill;
  });
  await saveBills(updated);
  return updated.find(b => b.id === id);
};
