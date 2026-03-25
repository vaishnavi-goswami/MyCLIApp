import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();


// 🔹 Home Screen
function HomeScreen({ navigation }) {
  const [food, setFood] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Foodie App</Text>
      <Text style={styles.heading}>Order Your Favorite Food</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter Food Item"
        value={food}
        onChangeText={setFood}
      />

      <Button
        title="Order Now"
        onPress={() => {
          if (food.trim() === '') {
            alert('Please enter a food item');
            return;
          }
          navigation.navigate('Details', { foodName: food });
        }}
      />
    </View>
  );
}


// 🔹 Details Screen
function DetailsScreen({ route }) {
  const { foodName } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Order Details</Text>

      <Text style={styles.detailsText}>
        🍽️ You ordered: {foodName}
      </Text>

      <Text style={styles.detailsText}>
        Estimated Time: 30 minutes
      </Text>

      <Text style={styles.detailsText}>
        Thank you for ordering!
      </Text>
    </View>
  );
}


// 🔹 Main App
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


// 🔹 Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20
  },
  heading: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 20,
    borderRadius: 5
  },
  detailsText: {
    fontSize: 18,
    marginVertical: 10,
    textAlign: 'center'
  }
});