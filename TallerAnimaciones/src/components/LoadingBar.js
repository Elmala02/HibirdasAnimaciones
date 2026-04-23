import React, { useEffect } from 'react';
import { StyleSheet, View, Text, Dimensions } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export default function LoadingBar() {
    const loadingWidth = useSharedValue(0);

    useEffect(() => {
        loadingWidth.value = withTiming(width - 40, { duration: 2500 });
    }, []);

    const loadingStyle = useAnimatedStyle(() => {
        return {
            width: loadingWidth.value,
        };
    });

    return (
        <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>CARGANDO RECURSOS...</Text>
            <View style={styles.loadingTrack}>
                <Animated.View style={[styles.loadingFill, loadingStyle]} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    loadingContainer: {
        position: 'absolute',
        top: 60,
        left: 20,
        right: 20,
    },
    loadingText: {
        color: '#9CA3AF',
        fontSize: 12,
        marginBottom: 5,
        fontFamily: 'sans-serif',
        letterSpacing: 2,
        fontWeight: 'bold',
    },
    loadingTrack: {
        height: 6,
        backgroundColor: '#112240',
        borderRadius: 3,
        width: '100%',
        overflow: 'hidden',
    },
    loadingFill: {
        height: '100%',
        backgroundColor: '#C9A227',
        borderRadius: 3,
    },
});
