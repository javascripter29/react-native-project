import React from "react";
import { StyleSheet, View, ScrollView } from "react-native";
import { Card, Text } from "react-native-paper";
import { useTheme } from "react-native-paper";

export default function Contacts({ route }) {
  const theme = useTheme();

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.colors.background, padding: 16 }}
    >
      <Card style={styles.card}>
        <Card.Cover source={{ uri: route.params.img }} resizeMode="contain" />
        <Card.Content>
          <Text variant="headlineMedium" style={styles.header}>
            {route.params.name}
          </Text>
          <Text variant="bodyLarge" style={styles.full}>
            {route.params.full}
          </Text>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 16,
  },
  card: {
    marginTop: 80,
  },
  header: {
    marginTop: 16,
    textAlign: "center",
  },
  full: {
    marginTop: 16,
    textAlign: "center",
  },
});
