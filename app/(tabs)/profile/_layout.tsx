import { Stack } from 'expo-router';

export default function ProfileStack() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: 'Perfil' }} />
            <Stack.Screen name="settings" options={{ title: 'Configurações do Perfil' }} />
        </Stack>
    );
}
