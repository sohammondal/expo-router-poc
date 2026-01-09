import { View, Text, StyleSheet } from 'react-native';

export default function ProfileLanguage() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Language Settings</Text>
      <Text style={styles.content}>
        This screen allows users to change their language preferences.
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

