import { Pressable, StyleSheet, Text } from "react-native";

type Props = {
    onPress: () => void;
};

export default function OnboardingButton({ onPress }: Props) {
    return (
        <Pressable
        onPress={onPress}
        style={({ pressed }) => [
            styles.button,
            pressed && styles.pressed,
        ]}
        >
        <Text style={styles.arrow}>→</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        width: 70,
        height: 50,
        alignItems: "center",
        justifyContent: "center",
    },

    arrow: {
        fontSize: 38,
        fontWeight: "300",
        color: "#0D3A2D",
    },

    pressed: {
        opacity: 0.5,
    },
});