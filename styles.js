import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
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
        paddingHorizontal: 15
    },
    titlebarTablet: {
        paddingTop: 20,
        padding: 10,
        backgroundColor: "#ffffff",
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 20
    },
    toolbarIcon: {
        paddingHorizontal: 5,
        paddingVertical: 5
    },
    navbar: {
        paddingBottom: 40,
        padding: 10,
        backgroundColor: "#ffffff",
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 20
    },
    navbarTablet: {
        paddingBottom: 20,
        padding: 10,
        backgroundColor: "#ffffff",
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 20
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

        backgroundColor: "#fff",
        marginTop: 0
    },
    cardImg: {
        height: 350,
    },
    scrollArea: {

    },
    row: {
        flexDirection: "row",
        paddingHorizontal: 5

    },
    userName: {
        alignContent: "center",
        justifyContent: "center",
        paddingHorizontal: 5
    },
    userNameText: {
        color: "#7d34eb",
        fontSize: 12,
        fontFamily: "KdamThmorPro_400Regular",
    }

});
