import { View, Text, StyleSheet } from 'react-native';

export default function PaymentsIndex() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Payments</Text>
      <Text style={styles.content}>
        This is the payments screen for landlords. Shows payout information. Currently uses webview.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  content: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
});

