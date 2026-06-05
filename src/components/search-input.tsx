import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors, Spacing } from '@/constants/theme';
import { useState } from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  Text,
  Pressable,
} from 'react-native';

export type SearchInputProps = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  resultCount?: number;
};

const SearchInput = ({
  value,
  onChangeText,
  placeholder = 'Search notes...',
  resultCount,
}: SearchInputProps) => {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'unspecified' ? 'light' : scheme];
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: colors.backgroundElement,
            borderColor: isFocused ? colors.text : 'transparent',
            borderWidth: 2,
          },
        ]}>
        <Text style={[styles.icon, { color: colors.textSecondary }]}>🔍</Text>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textSecondary}
          style={[styles.input, { color: colors.text }]}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        {value.length > 0 && (
          <Pressable
            onPress={() => onChangeText('')}
            hitSlop={8}
            style={styles.clearButton}>
            <Text style={[styles.clearIcon, { color: colors.textSecondary }]}>
              ✕
            </Text>
          </Pressable>
        )}
      </View>
      {value.length > 0 && resultCount !== undefined && (
        <Text style={[styles.resultText, { color: colors.textSecondary }]}>
          {resultCount} {resultCount === 1 ? 'result' : 'results'}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.three,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  icon: {
    fontSize: 16,
    marginRight: Spacing.two,
  },
  input: {
    flex: 1,
    fontSize: 16,
    padding: 0,
  },
  clearButton: {
    padding: Spacing.half,
  },
  clearIcon: {
    fontSize: 14,
    fontWeight: '600',
  },
  resultText: {
    fontSize: 13,
    marginTop: Spacing.two,
    marginLeft: Spacing.one,
  },
});

export default SearchInput;
