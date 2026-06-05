import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { StyleSheet, Text, View } from 'react-native';

export type HighlightedTextProps = {
  text: string;
  highlight: string;
  style?: object;
  highlightStyle?: object;
};

const HighlightedText = ({
  text,
  highlight,
  style,
  highlightStyle,
}: HighlightedTextProps) => {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'unspecified' ? 'light' : scheme];

  if (!highlight.trim()) {
    return <Text style={style}>{text}</Text>;
  }

  const regex = new RegExp(`(${highlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);

  return (
    <Text style={style}>
      {parts.map((part, index) => {
        const isMatch = part.toLowerCase() === highlight.toLowerCase();
        return isMatch ? (
          <View key={index} style={styles.inline}>
            <Text
              style={[
                style,
                styles.highlight,
                { backgroundColor: colors.text },
                highlightStyle,
              ]}>
              <Text style={{ color: colors.background }}>{part}</Text>
            </Text>
          </View>
        ) : (
          <Text key={index}>{part}</Text>
        );
      })}
    </Text>
  );
};

const styles = StyleSheet.create({
  inline: {
    flexDirection: 'row',
  },
  highlight: {
    borderRadius: 2,
    paddingHorizontal: 1,
  },
});

export default HighlightedText;
