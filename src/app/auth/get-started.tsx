import {
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { router } from "expo-router";
import { COLORS } from "../../constants/colors";

export default function GetStarted() {
    return (
        <View style={styles.container}>

        {/* Yellow background shape */}
        <View style={styles.yellowShape} />

        {/* Decorative dots */}
        <View style={styles.dots}>
            {Array.from({ length: 15 }).map((_, index) => (
            <View key={index} style={styles.dot} />
            ))}
        </View>

        {/* Logo */}
        <View style={styles.logoContainer}>
            <Image
            source={require("../../../assets/logo.png")}
            style={styles.logo}
            resizeMode="contain"
            />

            <Text style={styles.tagline}>
            Break free from terrifying debts
            </Text>

            <Text style={styles.tagline}>
            with PennyWise
            </Text>
        </View>

        {/* Buttons */}
        <View style={styles.actions}>

            <Pressable
            style={styles.loginButton}
            onPress={() => router.push("/auth/login")}
            >
            <Text style={styles.loginText}>
                Log in
            </Text>
            </Pressable>

            <Text style={styles.or}>
            or
            </Text>

            <Pressable
            style={styles.signupButton}
            onPress={() => router.push("/auth/signup")}
            >
            <Text style={styles.signupText}>
                New to PennyWise? Sign up!
            </Text>
            </Pressable>

        </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
        position: "relative",
        overflow: "hidden",
    },

    yellowShape: {
        position: "absolute",

        width: 300,
        height: 300,

        left: -115,
        top: -10,

        backgroundColor: COLORS.yellow,

        borderBottomRightRadius: 120,

        borderRightWidth: 2,
        borderBottomWidth: 2,
        borderColor: COLORS.primary,
    },

    dots: {
        position: "absolute",

        top: 105,
        right: 0,

        width: 80,

        flexDirection: "row",
        flexWrap: "wrap",

        gap: 12,
    },

    dot: {
        width: 13,
        height: 13,

        borderRadius: 7,

        backgroundColor: COLORS.secondary,
    },

    logoContainer: {
        flex: 1,

        alignItems: "center",
        justifyContent: "center",

        paddingTop: 70,
    },

    logo: {
        width: 170,
        height: 170,
    },

    tagline: {
        fontSize: 10,
        lineHeight: 15,

        color: COLORS.textSecondary,

        textAlign: "center",
    },

    actions: {
        paddingHorizontal: 28,
        paddingBottom: 35,
    },

    loginButton: {
        height: 42,

        borderRadius: 5,

        backgroundColor: COLORS.primary,

        alignItems: "center",
        justifyContent: "center",
    },

    loginText: {
        color: COLORS.white,

        fontSize: 11,
        fontWeight: "600",
    },

    or: {
        textAlign: "center",

        fontSize: 10,

        color: "#999999",

        marginVertical: 8,
    },

    signupButton: {
        height: 42,

        borderRadius: 5,

        borderWidth: 1,

        borderColor: COLORS.border,

        alignItems: "center",
        justifyContent: "center",
    },

    signupText: {
        fontSize: 11,

        color: COLORS.secondary,

        fontWeight: "500",
    },
});