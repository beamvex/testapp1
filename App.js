import { Quicksand_300Light } from "@expo-google-fonts/quicksand";
import { KdamThmorPro_400Regular } from "@expo-google-fonts/kdam-thmor-pro";
import { useFonts } from "expo-font";
import { StatusBar } from "expo-status-bar";
import { ScrollView, SafeAreaView, StyleSheet, Text, View } from "react-native";
import "@expo/match-media";
import { useMediaQuery } from "react-responsive";
import Ionicons from "@expo/vector-icons/Ionicons";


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
      <View
        style={isTabletOrMobileDevice ? styles.titlebar : styles.titlebarTablet}
      >

        <Text
          style={
            isTabletOrMobileDevice ? styles.logoText : styles.logoTextTablet
          }
        >
          The Unsocial Network
        </Text>
        <View style={
          styles.toolbarButtons
        }>
          <Ionicons name="md-checkmark-circle" size={32} color="#7d34eb" />
          <Ionicons name="md-checkmark-circle" size={32} color="#7d34eb" />
          <Ionicons name="md-checkmark-circle" size={32} color="#7d34eb" />
        </View>
      </View>
      <SafeAreaView style={styles.main}>
        <ScrollView style={styles.scrollArea}>
          <View style={styles.card}></View>
          <View style={styles.card}></View>
          <View style={styles.card}></View>
        </ScrollView>
      </SafeAreaView>
      <View
        style={isTabletOrMobileDevice ? styles.navbar : styles.navbarTablet}
      >
        <Ionicons name="md-checkmark-circle" size={32} color="#7d34eb" />
        <Ionicons name="md-checkmark-circle" size={32} color="#7d34eb" />
        <Ionicons name="md-checkmark-circle" size={32} color="#7d34eb" />
      </View>
    </View >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#7d34eb",
  },
  titlebar: {
    paddingTop: 50,
    padding: 10,
    backgroundColor: "#ffffff",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  titlebarTablet: {
    paddingTop: 20,
    padding: 10,
    backgroundColor: "#ffffff",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  navbar: {
    paddingBottom: 40,
    padding: 10,
    backgroundColor: "#ffffff",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  navbarTablet: {
    paddingBottom: 20,
    padding: 10,
    backgroundColor: "#ffffff",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  logoText: {
    color: "#7d34eb",
    fontSize: 22,
    fontFamily: "KdamThmorPro_400Regular",
  },
  logoTextTablet: {
    color: "#7d34eb",
    fontSize: 34,
    fontFamily: "KdamThmorPro_400Regular",
  },
  main: { flex: 1 },
  toolbarButtons: {
    flexDirection: "row"
  },
  card: {
    height: 350,
    backgroundColor: "#fff",
    marginTop: 7
  },
  scrollArea: {

  }

});
