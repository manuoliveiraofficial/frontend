import { Pressable, Text } from 'react-native';

export default function Texto(props) {
    const { style, text, action } = props;

    if (action) {
        return (
            <Pressable onPress={action} android_ripple={{ color: '#ccc' }} style={({ pressed }) => pressed && { opacity: 0.7 }}>
                <Text style={style}>{text}</Text>
            </Pressable>
        );
    }

    return (
        <Text style={style}>{text}</Text>
    );
}