import { Quicksand_300Light } from "@expo-google-fonts/quicksand";
import { KdamThmorPro_400Regular } from "@expo-google-fonts/kdam-thmor-pro";
import { useFonts } from "expo-font";
import { StatusBar } from "expo-status-bar";
import { ScrollView, SafeAreaView, StyleSheet, Text, View, Image } from "react-native";
import "@expo/match-media";
import { useMediaQuery } from "react-responsive";
import Ionicons from "@expo/vector-icons/Ionicons";
import { images } from "./imagelist";
import { styles } from "./styles";
import TitleBar from "./TitleBar";
import NavBar from "./NavBar";
import Card from "./Card";


export default function App() {
  const isTabletOrMobileDevice = useMediaQuery({
    maxDeviceWidth: 767, // alternatively...    query: "(max-device-width: 1224px)"
  });

  const [fontsLoaded] = useFonts({
    Quicksand_300Light,
    KdamThmorPro_400Regular,
  });

  if (!fontsLoaded) {
    return <Text>Loading...</Text>;
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <TitleBar isTabletOrMobileDevice={isTabletOrMobileDevice} />
      <SafeAreaView style={styles.main}>
        <ScrollView style={styles.scrollArea}>
          {images.map(function (img, i) {
            return <Card source={img}></Card>;
          })}

        </ScrollView>
      </SafeAreaView>
      <NavBar isTabletOrMobileDevice={isTabletOrMobileDevice} />
    </View >
  );
}

