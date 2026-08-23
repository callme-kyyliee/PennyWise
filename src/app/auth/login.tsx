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

export default function Login() {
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
            Welcome back
            </Text>

            <Text style={styles.subtitle}>
            Log in to continue managing your finances.
            </Text>

            <View style={styles.form}>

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
                placeholder="Enter your password"
                placeholderTextColor="#999"
                secureTextEntry
            />

            <Pressable>
                <Text style={styles.forgot}>
                Forgot password?
                </Text>
            </Pressable>

            <Pressable style={styles.loginButton}>
                <Text style={styles.loginText}>
                Log in
                </Text>
            </Pressable>

            </View>

            <View style={styles.signupContainer}>

            <Text style={styles.accountText}>
                Don't have an account?
            </Text>

            <Pressable
                onPress={() => router.push("/auth/signup")}
            >
                <Text style={styles.signupText}>
                Sign up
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
        marginTop: 30,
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

    forgot: {
        marginTop: 12,

        textAlign: "right",

        color: COLORS.secondary,

        fontSize: 12,
        fontWeight: "600",
    },

    loginButton: {
        height: 48,

        backgroundColor: COLORS.primary,

        borderRadius: 7,

        alignItems: "center",
        justifyContent: "center",

        marginTop: 25,
    },

    loginText: {
        color: COLORS.white,
        fontWeight: "600",
    },

    signupContainer: {
        flexDirection: "row",
        justifyContent: "center",

        marginTop: 25,
    },

    accountText: {
        color: COLORS.textSecondary,
        fontSize: 12,
    },

    signupText: {
        color: COLORS.secondary,
        fontWeight: "700",
        fontSize: 12,

        marginLeft: 5,
    },
});