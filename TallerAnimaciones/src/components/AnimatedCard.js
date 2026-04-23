import React from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function AnimatedCard({ duration = 2000 }) {
    return (
        <Animated.View entering={FadeInDown.duration(duration)} style={styles.heroCard}>
            <Text style={styles.subtitle}>MODULARES SALAZAR</Text>
            <Text style={styles.title}>
                Taller de <Text style={styles.highlight}>Animaciones</Text>
            </Text>
            <Text style={styles.description}>
                Aplicamos React Native Reanimated basándonos en la interfaz de la página principal.
            </Text>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    heroCard: {
        backgroundColor: '#112240',
        padding: 30,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#233554',
    },
    subtitle: {
        color: '#C9A227',
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 3,
        marginBottom: 10,
    },
    title: {
        color: '#E6EDF3',
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    highlight: {
        color: '#C9A227',
    },
    description: {
        color: '#9CA3AF',
        fontSize: 16,
        lineHeight: 24,
    },
});
