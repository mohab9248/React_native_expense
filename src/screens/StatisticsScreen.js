import React from "react";
import { Text, StyleSheet, View } from "react-native";
export function StatisticsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>StatisticsScreen</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8F9FA",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2D3436",
  },
});
