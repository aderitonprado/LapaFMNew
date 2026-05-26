import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function PrincipalScreen() {
  return (
    <LinearGradient
      colors={['#000715', '#010B1C', '#000715']}
      locations={[0, 0.5, 1]}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="#000715" />
      <Text style={styles.neonTitle}>Lapa FM</Text>
      <View style={styles.playerPlaceholder}>
        <Text style={styles.neonSubtitle}>Pronto para o Streaming</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  neonTitle: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#00F0FF',
    textShadowColor: 'rgba(0, 240, 255, 0.8)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
    marginBottom: 10,
  },
  neonSubtitle: {
    fontSize: 16,
    color: '#FF007F',
    textShadowColor: 'rgba(255, 0, 127, 0.8)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  playerPlaceholder: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: '#FF007F',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
    shadowColor: '#FF007F',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 8,
  },
});
