import { View, Text, Button, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function ExploreScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>🌎 Tela Explore</Text>
            <Button title="Abrir informações" onPress={() => router.push('/(tabs)/explore/info')} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    title: { fontSize: 20, fontWeight: '700' },
});
