import React from 'react';
import { StyleSheet, Text, Pressable } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withSpring } from 'react-native-reanimated';

export default function AnimatedButton() {
    const buttonScale = useSharedValue(1);
    const buttonAnimatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: buttonScale.value }],
        };
    });

    return (
        <Animated.View style={[buttonAnimatedStyle, styles.buttonContainer]}>
            <Pressable
                onPressIn={() => (buttonScale.value = withTiming(0.9, { duration: 100 }))}
                onPressOut={() => (buttonScale.value = withSpring(1))}
                style={styles.button}
            >
                <Text style={styles.buttonText}>SOLICITAR COTIZACIÓN</Text>
            </Pressable>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    buttonContainer: {
        alignItems: 'center',
        marginTop: 40,
    },
    button: {
        backgroundColor: '#C9A227',
        paddingVertical: 15,
        paddingHorizontal: 30,
        borderRadius: 8,
    },
    buttonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 14,
        letterSpacing: 1,
    },
});
