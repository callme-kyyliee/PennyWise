import { router } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";

import OnboardingButton from "../../components/onboarding/onboarding-button";
import OnboardingDots from "../../components/onboarding/onboarding-dots";
import { COLORS } from "../../constants/colors";

export default function IntroOne() {
    return (
        <View style={styles.container}>

        {/* Illustration area */}
        <View style={styles.illustrationContainer}>
            <View style={styles.greenShape} />

            <Image
            source={require("../../../assets/intro-1.png")}
            style={styles.illustration}
            resizeMode="contain"
            />
        </View>

        {/* Content */}
        <View style={styles.content}>

            <Text style={styles.title}>
            Set your{"\n"}financial goals
            </Text>

            <Text style={styles.description}>
            Your goals will help us formulate right{"\n"}
            recommendations for success
            </Text>

        </View>

        {/* Bottom */}
        <View style={styles.bottom}>

            <OnboardingDots activeIndex={0} />

            <OnboardingButton
            onPress={() => router.push("/onboarding/intro-2")}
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
        backgroundColor: COLORS.secondary,

        right: -150,
        top: 80,

        borderBottomLeftRadius: 220,
        borderTopLeftRadius: 220,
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