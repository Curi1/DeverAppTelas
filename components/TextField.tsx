import { forwardRef } from 'react';
import { TextInput, View, Text, StyleSheet, TextInputProps } from 'react-native';

type Props = TextInputProps & {
    label: string;
    error?: string;
};

const TextField = forwardRef<TextInput, Props>(({ label, error, ...rest }, ref) => {
    const hasError = !!error;
    return (
        <View style={styles.wrapper}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                ref={ref}
                style={[styles.input, hasError && styles.inputError]}
                placeholderTextColor="#9ca3af"
                {...rest}
            />
            {hasError ? <Text style={styles.error}>{error}</Text> : null}
        </View>
    );
});

export default TextField;

const styles = StyleSheet.create({
    wrapper: { marginBottom: 14 },
    label: { fontSize: 14, marginBottom: 6, fontWeight: '600' },
    input: {
        borderWidth: 1,
        borderColor: '#cbd5e1',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 12,
        fontSize: 14,
        backgroundColor: '#fff',
    },
    inputError: { borderColor: '#ef4444' },
    error: { color: '#ef4444', fontSize: 12, marginTop: 6 },
});
