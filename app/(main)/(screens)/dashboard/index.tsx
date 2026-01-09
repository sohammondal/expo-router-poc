import { View, Text, StyleSheet } from 'react-native';

export default function DashboardIndex() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Landlord Dashboard</Text>
      <Text style={styles.content}>
        This is the landlord dashboard. Shows rental management overview. Currently uses webview.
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

