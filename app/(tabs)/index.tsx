import { StatusBar } from 'expo-status-bar';
import {
    SafeAreaView,
    KeyboardAvoidingView,
    Platform,
    View,
    Text,
    StyleSheet,
    ScrollView,
} from 'react-native';
import { useRef, useState } from 'react';
import Title from '@/components/Title';
import HelperText from '@/components/HelperText';
import TextField from '@/components/TextField';
import ButtonPrimary from '@/components/ButtonPrimary';
import ButtonSocial from '@/components/ButtonSocial';
import { router } from 'expo-router';


export default function Index() {
    const passwordRef = useRef(null);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    function handleLogin() {
        if (email === 'teste@ucb.com' && password === 'Senha123!') {
            // @ts-ignore
            router.push('/home');
        } else {
            alert('E-mail ou senha inválidos');
        }
    }

    const emailHelp =
        'Please enter a valid email, ex: user@example.com';
    const passwordHelp =
        'Please enter a valid password:\n- Minimum 8 characters, one uppercase letter, one lowercase letter,\n  one numeric digit, one special character.';

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar style="dark" />
            <KeyboardAvoidingView
                behavior={Platform.select({ ios: 'padding', android: undefined })}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                    <Title>Login</Title>

                    {/* Email */}
                    <TextField
                        label="E-mail"
                        placeholder="Enter your e-mail"
                        autoCapitalize="none"
                        keyboardType="email-address"
                        returnKeyType="next"
                        onSubmitEditing={() => (passwordRef as any)?.current?.focus?.()}
                        value={email}
                        onChangeText={setEmail}
                    />
                    <HelperText>{emailHelp}</HelperText>

                    {/* Password */}
                    <TextField
                        ref={passwordRef as any}
                        label="Password"
                        placeholder="Enter your password"
                        secureTextEntry
                        value={password}
                        onChangeText={setPassword}
                    />
                    <HelperText>{passwordHelp}</HelperText>

                    {/* Botões */}
                    <View style={{ height: 16 }} />

                    <ButtonPrimary title="Login with E-mail" icon="mail-outline" onPress={handleLogin} />

                    <View style={{ height: 10 }} />
                    <ButtonSocial title="Login with Facebook" variant="facebook" onPress={() => {}} />

                    <View style={{ height: 10 }} />
                    <ButtonSocial title="Login with Google" variant="google" onPress={() => {}} />

                    {/* Rodapé */}
                    <View style={{ height: 26 }} />
                    <View style={styles.footerRow}>
                        <Text style={styles.footerText}>Don't have an account? </Text>
                        <Text style={[styles.footerText, styles.link]}>Sign up</Text>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: '#fff' },
    container: {
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 32,
    },
    footerRow: {
        flexDirection: 'row',
        justifyContent: 'center',
    },
    footerText: {
        color: '#111827',
        fontSize: 14,
    },
    link: {
        color: '#2563eb',
        fontWeight: '700',
    },
});
