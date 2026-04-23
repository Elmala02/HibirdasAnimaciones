import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';

export default function DraggableSquare() {
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);

    const dragGesture = Gesture.Pan()
        .onUpdate((event) => {
            translateX.value = event.translationX;
            translateY.value = event.translationY;
        })
        .onEnd(() => {
            translateX.value = withSpring(0);
            translateY.value = withSpring(0);
        });

    const draggableStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { translateX: translateX.value },
                { translateY: translateY.value },
            ],
        };
    });

    return (
        <View style={styles.dragContainer}>
            <Text style={styles.dragHint}>Arrastra el elemento 3D libremente por la pantalla</Text>
            <GestureDetector gesture={dragGesture}>
                <Animated.View style={[styles.draggableSquare, draggableStyle]}>
                    <Text style={styles.draggableText}>3D</Text>
                </Animated.View>
            </GestureDetector>
        </View>
    );
}

const styles = StyleSheet.create({
    dragContainer: {
        marginTop: 80,
        alignItems: 'center',
    },
    dragHint: {
        color: '#9CA3AF',
        marginBottom: 20,
        fontSize: 14,
        textAlign: 'center',
    },
    draggableSquare: {
        width: 80,
        height: 80,
        backgroundColor: 'rgba(201, 162, 39, 0.2)',
        borderWidth: 2,
        borderColor: '#C9A227',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    draggableText: {
        color: '#C9A227',
        fontWeight: 'bold',
        fontSize: 20,
    },
});
