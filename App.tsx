import { StatusBar } from 'expo-status-bar';
import { Text, View, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>
          Welcome to My247Reads!
        </Text>
        <Text style={styles.subtitle}>
          Your React Native TypeScript app is ready! love
        </Text>
        
        <View style={styles.buttonContainer}>
          <View style={[styles.button, styles.primaryButton]}>
            <Text style={styles.buttonText}>Primary Button</Text>
          </View>
          <View style={[styles.button, styles.secondaryButton]}>
            <Text style={styles.buttonText}>Secondary Button</Text>
          </View>
          <View style={[styles.button, styles.outlineButton]}>
            <Text style={styles.outlineButtonText}>Outline Button</Text>
          </View>
        </View>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eff6ff', // blue-50
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    backgroundColor: 'white',
    padding: 32,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    width: '100%',
    maxWidth: 400,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#dc2626', // red-600
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    color: '#2563eb', // blue-600
    textAlign: 'center',
    marginBottom: 24,
  },
  buttonContainer: {
    gap: 12,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButton: {
    backgroundColor: '#3b82f6', // blue-500
  },
  secondaryButton: {
    backgroundColor: '#6b7280', // gray-500
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#3b82f6', // blue-500
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
  },
  outlineButtonText: {
    color: '#3b82f6', // blue-500
    fontWeight: '600',
  },
});
