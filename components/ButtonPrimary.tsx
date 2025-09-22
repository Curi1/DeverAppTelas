import { Pressable, Text, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Props = {
    title: string;
    onPress?: () => void;
    disabled?: boolean;
    style?: ViewStyle;
    icon?: keyof typeof Ionicons.glyphMap;
};

export default function ButtonPrimary({ title, onPress, disabled, style, icon }: Props) {
    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            style={({ pressed }) => [
                styles.btn,
                pressed && { opacity: 0.9 },
                disabled && { opacity: 0.6 },
                style,
            ]}
        >
            {icon ? <Ionicons name={icon} size={16} color="#fff" style={{ marginRight: 8 }} /> : null}
            <Text style={styles.text}>{title}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    btn: {
        backgroundColor: '#0a0a0a',
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    text: { color: '#fff', fontWeight: '700' },
});
