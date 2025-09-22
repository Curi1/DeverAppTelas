import { Text, StyleSheet } from 'react-native';

type Props = { children: React.ReactNode };

export default function Title({ children }: Props) {
    return <Text style={styles.title}>{children}</Text>;
}

const styles = StyleSheet.create({
    title: {
        fontSize: 28,
        fontWeight: '700',
        marginBottom: 16,
    },
});
