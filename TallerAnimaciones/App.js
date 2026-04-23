import 'react-native-gesture-handler';
import React from 'react';
import { StyleSheet, View, SafeAreaView } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Importación de módulos divididos
import LoadingBar from './src/components/LoadingBar';
import AnimatedCard from './src/components/AnimatedCard';
import AnimatedButton from './src/components/AnimatedButton';
import DraggableSquare from './src/components/DraggableSquare';

export default function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaView style={styles.container}>

        {/* 4) Componente inicial: Barra de cargando Horizontalmente */}
        <LoadingBar />

        <View style={styles.content}>
          {/* 1) Texto/Tarjeta con entrada desde abajo y opacidad */}
          {/* Aquí puedes ajustar el 'duration' para ver distintas velocidades (ej. ms) */}
          <AnimatedCard duration={2000} />

          {/* 2) Botón que se reduce al presionarlo */}
          <AnimatedButton />

          {/* 3) Componente cuadrado arrastrable por el usuario */}
          <DraggableSquare />
        </View>

      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#0A192F', // Fondo adaptado de Modulares Salazar
    justifyContent: 'center',
  },
  content: {
    padding: 20,
    justifyContent: 'center',
    flex: 1,
    marginTop: 80,
  },
});
