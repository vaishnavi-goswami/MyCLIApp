import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();


// 🔹 Home Screen
function HomeScreen({ navigation }) {
  const [destination, setDestination] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Travel Explorer</Text>

      <Text style={styles.heading}>Explore Your Destination</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter Destination Name"
        value={destination}
        onChangeText={setDestination}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          if (destination.trim() === '') {
            alert('Enter destination');
            return;
          }
          navigation.navigate('Details', { place: destination });
        }}
      >
        <Text style={styles.buttonText}>Explore</Text>
      </TouchableOpacity>
    </View>
  );
}


// 🔹 Destination Screen
function DetailsScreen({ route, navigation }) {
  const { place } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Travel Destination</Text>

      <Text style={styles.place}>Destination: {place}</Text>

      <Image
        source={{
          uri: 'https://images.pexels.com/photos/753626/pexels-photo-753626.jpeg'
        }}
        style={styles.image}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Go Back</Text>
      </TouchableOpacity>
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
    alignItems: 'center',
    padding: 20
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20
  },
  heading: {
    fontSize: 18,
    marginBottom: 20
  },
  input: {
    width: '100%',
    borderWidth: 1,
    padding: 10,
    marginBottom: 20,
    borderRadius: 5
  },
  button: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 5
  },
  buttonText: {
    color: '#fff',
    fontSize: 16
  },
  place: {
    fontSize: 18,
    marginBottom: 20
  },
  image: {
    width: 250,
    height: 150,
    marginBottom: 20,
    borderRadius: 10
  }
});
