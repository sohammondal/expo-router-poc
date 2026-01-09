import { View, Text, StyleSheet } from 'react-native';

export default function ProfileWebview() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile Webview</Text>
      <Text style={styles.content}>
        This screen would normally show a webview with profile settings from the web app.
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

