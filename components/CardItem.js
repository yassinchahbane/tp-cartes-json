import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Linking } from 'react-native';

// export par défaut
export default function CardItem({ title, description, image }) {
  
  // Simple function to open website
  const openWebsite = (url) => {
    Linking.openURL(url);
  };

  return (
    <View style={styles.card}>
      <Image source={{ uri: image }} style={styles.cover} />
      <View style={styles.body}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.desc}>{description}</Text>
        
       
        {title === 'React Native' && (
          <TouchableOpacity 
            style={styles.button} 
            onPress={() => openWebsite('https://reactnative.dev')}
          >
            <Text style={styles.buttonText}>React Native</Text>
          </TouchableOpacity>
        )}
        
        {title === 'Expo' && (
          <TouchableOpacity 
            style={styles.button} 
            onPress={() => openWebsite('https://docs.expo.dev')}
          >
            <Text style={styles.buttonText}>Expo</Text>
          </TouchableOpacity>
        )}
        
        {title === 'Flexbox' && (
          <TouchableOpacity 
            style={styles.button} 
            onPress={() => openWebsite('https://reactnative.dev/docs/flexbox')}
          >
            <Text style={styles.buttonText}>Flexbox</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
  },
  cover: { width: '100%', height: 150 },
  body: { padding: 12 },
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 6 },
  desc: { color: '#555', marginBottom: 12 },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    minWidth: 100,
    marginTop: 8,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
    textAlign: 'center',
  },
});