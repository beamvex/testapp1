import { Ionicons } from "@expo/vector-icons";
import { styles } from "./styles";
import { Text, View } from "react-native";

export default function NavBar(props) {
    return <View
        style={props.isTabletOrMobileDevice ? styles.navbar : styles.navbarTablet}
    >
        <Ionicons name="md-checkmark-circle" size={32} color="#7d34eb" />
        <Ionicons name="md-checkmark-circle" size={32} color="#7d34eb" />
        <Ionicons name="md-checkmark-circle" size={32} color="#7d34eb" />
    </View>
}