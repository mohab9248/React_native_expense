import React from "react";
import { View, Text, StyleSheet } from "react-native";

export const WalletScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>WalletScreen</Text>
    </View>
  );
};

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
