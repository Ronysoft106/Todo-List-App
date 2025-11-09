
import React from 'react';
import { View, StyleSheet } from 'react-native';
import TodoList from './src/components/TodoList'; 

export default function App() {
  return (
    <View style={styles.container}>
      <TodoList></TodoList>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
