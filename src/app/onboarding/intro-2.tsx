import { router } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";

import OnboardingButton from "../../components/onboarding/onboarding-button";
import OnboardingDots from "../../components/onboarding/onboarding-dots";
import { COLORS } from "../../constants/colors";

export default function IntroTwo() {
  return (
    <View style={styles.container}>

      <View style={styles.illustrationContainer}>

        <View style={styles.greenShape} />

        <Image
          source={require("../../../assets/intro-2.png")}
          style={styles.illustration}
          resizeMode="contain"
        />

      </View>

      <View style={styles.content}>

        <Text style={styles.title}>
          Follow our tips{"\n"}and tricks
        </Text>

        <Text style={styles.description}>
          Personalized solutions curated by{"\n"}
          PennyWise AI
        </Text>

      </View>

      <View style={styles.bottom}>

        <OnboardingDots activeIndex={1} />

        <OnboardingButton
          onPress={() => router.push("/onboarding/intro-3")}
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

        width: 450,
        height: 360,

        right: -80,
        top: 190,

        backgroundColor: COLORS.secondary,

        borderTopLeftRadius: 250,
        borderTopRightRadius: 250,
    },

    illustration: {
        width: "100%",
        height: "95%",

        alignSelf: "center",
        marginTop: 25,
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