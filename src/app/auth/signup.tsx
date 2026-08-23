import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { router } from "expo-router";
import { COLORS } from "../../constants/colors";

export default function Signup() {
    return (
        <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
        <View style={styles.content}>

            <Text style={styles.logoText}>
            PennyWise
            </Text>

            <Text style={styles.title}>
            Create an account
            </Text>

            <Text style={styles.subtitle}>
            Start taking control of your finances today.
            </Text>

            <View style={styles.form}>

            <Text style={styles.label}>
                Full name
            </Text>

            <TextInput
                style={styles.input}
                placeholder="Enter your name"
                placeholderTextColor="#999"
            />

            <Text style={styles.label}>
                Email
            </Text>

            <TextInput
                style={styles.input}
                placeholder="Enter your email"
                placeholderTextColor="#999"
                keyboardType="email-address"
                autoCapitalize="none"
            />

            <Text style={styles.label}>
                Password
            </Text>

            <TextInput
                style={styles.input}
                placeholder="Create a password"
                placeholderTextColor="#999"
                secureTextEntry
            />

            <Pressable style={styles.signupButton}>
                <Text style={styles.signupButtonText}>
                Create account
                </Text>
            </Pressable>

            </View>

            <View style={styles.loginContainer}>

            <Text style={styles.accountText}>
                Already have an account?
            </Text>

            <Pressable
                onPress={() => router.push("/auth/login")}
            >
                <Text style={styles.loginText}>
                Log in
                </Text>
            </Pressable>

            </View>

        </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
    },

    content: {
        flex: 1,
        paddingHorizontal: 28,
        justifyContent: "center",
    },

    logoText: {
        fontSize: 28,
        fontWeight: "800",
        color: COLORS.primary,
        textAlign: "center",
        marginBottom: 45,
    },

    title: {
        fontSize: 25,
        fontWeight: "700",
        color: COLORS.primary,
    },

    subtitle: {
        marginTop: 8,
        color: COLORS.textSecondary,
        fontSize: 13,
        lineHeight: 19,
    },

    form: {
        marginTop: 20,
    },

    label: {
        fontSize: 12,
        fontWeight: "600",
        color: COLORS.primary,
        marginBottom: 7,
        marginTop: 15,
    },

    input: {
        height: 48,

        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 7,

        paddingHorizontal: 14,

        fontSize: 13,
        color: COLORS.primary,
    },

    signupButton: {
        height: 48,

        backgroundColor: COLORS.primary,

        borderRadius: 7,

        alignItems: "center",
        justifyContent: "center",

        marginTop: 25,
    },

    signupButtonText: {
        color: COLORS.white,
        fontWeight: "600",
    },

    loginContainer: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 25,
    },

    accountText: {
        color: COLORS.textSecondary,
        fontSize: 12,
    },

    loginText: {
        color: COLORS.secondary,
        fontWeight: "700",
        fontSize: 12,
        marginLeft: 5,
    },
});