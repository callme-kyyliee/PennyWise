import { router } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";

import OnboardingButton from "../../components/onboarding/onboarding-button";
import OnboardingDots from "../../components/onboarding/onboarding-dots";
import { COLORS } from "../../constants/colors";

export default function IntroThree() {
    return (
        <View style={styles.container}>

        <View style={styles.illustrationContainer}>

            <View style={styles.greenShape} />

            <Image
            source={require("../../../assets/intro-3.png")}
            style={styles.illustration}
            resizeMode="contain"
            />

        </View>

        <View style={styles.content}>

            <Text style={styles.title}>
            Enjoy financial{"\n"}success
            </Text>

            <Text style={styles.description}>
            You can track your progress and{"\n"}
            achievements
            </Text>

        </View>

        <View style={styles.bottom}>

            <OnboardingDots activeIndex={2} />

            <OnboardingButton
            onPress={() => router.replace("/auth/get-started")}
            />

        </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
    },

    illustrationContainer: {
        height: "55%",
        position: "relative",
        overflow: "hidden",
    },

    greenShape: {
        position: "absolute",

        width: 380,
        height: 400,

        left: -150,
        top: 80,

        backgroundColor: COLORS.secondary,

        borderBottomRightRadius: 220,
        borderTopRightRadius: 220,
    },

    illustration: {
        width: "95%",
        height: "95%",

        alignSelf: "center",
        marginTop: 30,
    },

    content: {
        flex: 1,
        alignItems: "center",
        paddingHorizontal: 20,
    },

    title: {
        marginTop: 10,

        fontSize: 21,
        lineHeight: 26,

        fontWeight: "700",
        textAlign: "center",

        color: COLORS.primary,
    },

    description: {
        marginTop: 12,

        fontSize: 11,
        lineHeight: 16,

        textAlign: "center",

        color: COLORS.textSecondary,
    },

    bottom: {
        height: 85,

        paddingHorizontal: 25,

        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
});