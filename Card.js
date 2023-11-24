import { Ionicons } from "@expo/vector-icons";
import { styles } from "./styles";
import { Image, Text, View } from "react-native";

export default function Card(props) {
    return <View
        style={styles.card} >
        <Image style={styles.cardImg} source={props.source}></Image>
        <View style={
            styles.toolbarButtons
        }>
            <Text>Comments</Text>
        </View>
        <View style={
            styles.toolbarButtons
        }>
            <Ionicons name="md-checkmark-circle" size={32} color="#7d34eb" />
            <Ionicons name="md-checkmark-circle" size={32} color="#7d34eb" />
            <Ionicons name="md-checkmark-circle" size={32} color="#7d34eb" />
        </View>
    </View>
}