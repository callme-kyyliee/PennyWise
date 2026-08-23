import { StyleSheet, View } from "react-native";

type Props = {
    activeIndex: number;
};

export default function OnboardingDots({ activeIndex }: Props) {
    return (
        <View style={styles.container}>
        {[0, 1, 2].map((index) => (
            <View
            key={index}
            style={[
                styles.dot,
                index === activeIndex && styles.activeDot,
            ]}
            />
        ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 6,
    },

    dot: {
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: "#D5D5D5",
    },

    activeDot: {
        width: 20,
        backgroundColor: "#0D3A2D",
    },
});