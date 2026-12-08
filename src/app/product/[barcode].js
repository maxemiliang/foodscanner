import { useLocalSearchParams } from "expo-router";
import { View, Text } from "react-native";

import globalStyles from "../../lib/global-styles";

export default function Product() {
  const params = useLocalSearchParams();
  console.log(params);

  return (
    <View style={globalStyles.container}>
      <Text>{params.barcode}</Text>
    </View>
  );
}
