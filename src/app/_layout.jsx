import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: "Food Scanner" }}
      ></Stack.Screen>
      <Stack.Screen
        name="scan"
        options={{ title: "Scan a product" }}
      ></Stack.Screen>
      <Stack.Screen
        name="product/[barcode]"
        options={{ title: "Product view" }}
      ></Stack.Screen>
    </Stack>
  );
}
