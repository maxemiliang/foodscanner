import { View, StyleSheet, Text, Pressable } from "react-native";
import { useCameraPermissions, CameraView } from "expo-camera";
import { useRouter } from "expo-router";
import { useState } from "react";
import globalStyles from "../lib/global-styles";

export default function Scan() {
  const router = useRouter();

  const [permission, requestPermission] = useCameraPermissions();
  const [barcode, setBarcode] = useState("");

  function handleBarcodeScanned(result) {
    if (barcode === result.data) return;
    setBarcode(result.data);
    router.replace(`/product/${result.data}`);
  }

  if (!permission) {
    return <View style={globalStyles.container}></View>;
  }

  if (!permission.granted) {
    return (
      <View style={globalStyles.container}>
        <Text>We need permission to use the camera</Text>
        <Pressable style={styles.askButton} onPress={requestPermission}>
          <Text style={styles.askButtonText}>Allow Camera</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={globalStyles.container}>
      <CameraView
        style={StyleSheet.absoluteFill}
        facing={"back"}
        barcodeScannerSettings={{
          barcodeTypes: ["ean13", "ean8", "upc_a", "upc_e"],
        }}
        onBarcodeScanned={handleBarcodeScanned}
      />

      <View pointerEvents="none" style={styles.overlay}>
        <View style={styles.frame}></View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    alignItems: "center",
    justifyContent: "center",
  },
  frame: {
    width: 260,
    height: 140,
    borderWidth: 3,
    borderColor: "white",
    borderRadius: 5,
  },
  askButton: {
    backgroundColor: "red",
    padding: 12,
    borderRadius: 5,
  },
  askButtonText: {
    color: "white",
  },
});
