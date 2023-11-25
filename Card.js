import { Ionicons } from "@expo/vector-icons";
import { styles } from "./styles";
import { Image, Text, View } from "react-native";

export default function Card(props) {
    return <View
        style={styles.card} >
        <View style={styles.row}>
            <Ionicons name="person" size={32} color="#7d34eb" />
            <View style={styles.userName}>
                <Text style={styles.userNameText}>User 1</Text></View>
        </View>
        <Image style={styles.cardImg} source={props.source}></Image>
        <View style={styles.row}>
            <View style={
                styles.toolbarButtons
            }>
                <Text style={styles.userNameText}>Comments</Text>
            </View>
            <View style={
                styles.toolbarButtons
            }>
                <Ionicons name="md-checkmark-circle" size={32} color="#7d34eb" />
                <Ionicons name="md-checkmark-circle" size={32} color="#7d34eb" />
                <Ionicons name="md-checkmark-circle" size={32} color="#7d34eb" />
            </View>
        </View>
    </View>
}