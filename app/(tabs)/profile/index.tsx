import { View, Text, Button, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function ProfileScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>👤 Tela de Perfil</Text>
            <Button title="Ir para Configurações" onPress={() => router.push('/(tabs)/profile/settings')} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    title: { fontSize: 20, fontWeight: '700' },
});
