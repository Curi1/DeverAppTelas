import { Pressable, Text, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Variant = 'facebook' | 'google';

type Props = {
    title: string;
    variant: Variant;
    onPress?: () => void;
    style?: ViewStyle;
};

const COLORS: Record<Variant, string> = {
    facebook: '#1877F2',
    google: '#EA4335',
};

const ICONS: Record<Variant, keyof typeof Ionicons.glyphMap> = {
    facebook: 'person-outline',
    google: 'logo-google',
};

export default function ButtonSocial({ title, variant, onPress, style }: Props) {
    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [
                styles.btn,
                { backgroundColor: COLORS[variant] },
                pressed && { opacity: 0.9 },
                style,
            ]}
        >
            <Ionicons name={ICONS[variant]} size={16} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.text}>{title}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    btn: {
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    text: { color: '#fff', fontWeight: '700' },
});
