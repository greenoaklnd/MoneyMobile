import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AddWishlistItemScreen({ navigation }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  const addItem = async () => {
    if (!name.trim()) return;

    const stored = await AsyncStorage.getItem('wishlist');
    const wishlist = stored ? JSON.parse(stored) : [];

    const newItem = {
      id: Date.now().toString(), // simple + reliable
      name: name.trim(),
      price: price ? parseFloat(price) : null,
    };

    wishlist.push(newItem);
    await AsyncStorage.setItem('wishlist', JSON.stringify(wishlist));

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Item name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Headphones"
      />

      <Text style={styles.label}>Price (optional)</Text>
      <TextInput
        style={styles.input}
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
        placeholder="100"
      />

      <Button title="Add to Wishlist" onPress={addItem} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  label: { marginTop: 10, fontWeight: 'bold' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginTop: 5,
  },
});
