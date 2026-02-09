import { Image, Pressable } from 'react-native';

export default function Imagem(props) {
  const { style, source, action } = props;

  if (action) {
    return (
      <Pressable onPress={action} android_ripple={{ color: '#ccc' }} style={({ pressed }) => pressed && { opacity: 0.7 }}>
        <Image
          style={style}
          source={source}
        />
      </Pressable>
    );
  }

  return (
    <Image
      style={style}
      source={source}
    />
  );
}
