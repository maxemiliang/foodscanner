import { Text, View, StyleSheet, Pressable } from "react-native";
import { useRouter } from "expo-router";
import globalStyles from "../lib/global-styles";

export default function Index() {
  const router = useRouter();

  return (
    <View style={globalStyles.container}>
      <Text style={styles.introText}>Food Scanner</Text>
      <Pressable style={styles.button} onPress={() => router.push("/scan")}>
        <Text style={styles.buttonText}>Press me</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    backgroundColor: "blue",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
  },
  introText: {
    fontSize: 24,
  },
});
