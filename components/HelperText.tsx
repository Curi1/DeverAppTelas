import { Text, StyleSheet } from 'react-native';

type Props = { children: React.ReactNode };

export default function HelperText({ children }: Props) {
    return <Text style={styles.helper}>{children}</Text>;
}

const styles = StyleSheet.create({
    helper: {
        fontSize: 12,
        color: '#6b7280',
        marginTop: 6,
        lineHeight: 16,
    },
});
