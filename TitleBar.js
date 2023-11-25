import { Ionicons } from "@expo/vector-icons";
import { styles } from "./styles";
import { Text, View } from "react-native";

export default function TitleBar(props) {
    return <View
        style={props.isTabletOrMobileDevice ? styles.titlebar : styles.titlebarTablet}
    >
        <Text
            style={
                props.isTabletOrMobileDevice ? styles.logoText : styles.logoTextTablet
            }
        >
            The Unsocial Network
        </Text>
        <View style={
            styles.toolbarButtons
        }>

            <Ionicons name="md-heart-outline" size={26} color="#7d34eb" style={styles.toolbarIcon} />
            <Ionicons name="md-paper-plane-outline" size={26} color="#7d34eb" style={styles.toolbarIcon} />
        </View>
    </View>
}