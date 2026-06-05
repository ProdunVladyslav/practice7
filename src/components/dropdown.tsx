import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors, Spacing } from '@/constants/theme';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useState } from 'react';

export type DropdownVariant = {
  label: string;
  value: string;
};

type DropdownProps = {
  variants: DropdownVariant[];
  selectedValue: string;
  onSelect: (value: string) => void;
  placeholder?: string;
};

const Dropdown = ({ variants, selectedValue, onSelect, placeholder = 'Select...' }: DropdownProps) => {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'unspecified' ? 'light' : scheme];
  const [isOpen, setIsOpen] = useState(false);

  const selectedLabel = variants.find(v => v.value === selectedValue)?.label || placeholder;

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.selector, { backgroundColor: colors.backgroundElement, borderColor: colors.textSecondary }]}
        onPress={() => setIsOpen(!isOpen)}
        activeOpacity={0.8}
      >
        <Text style={[styles.selectorText, { color: colors.text }]}>{selectedLabel}</Text>
        <Text style={[styles.arrow, { color: colors.textSecondary }]}>{isOpen ? '▲' : '▼'}</Text>
      </TouchableOpacity>

      {isOpen && (
        <View style={[styles.dropdown, { backgroundColor: colors.backgroundElement }]}>
          {variants.map((variant) => (
            <TouchableOpacity
              key={variant.value}
              style={[
                styles.option,
                selectedValue === variant.value && { backgroundColor: colors.backgroundSelected }
              ]}
              onPress={() => {
                onSelect(variant.value);
                setIsOpen(false);
              }}
            >
              <Text style={[styles.optionText, { color: colors.text }]}>{variant.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '85%',
    alignSelf: 'center',
    marginBottom: Spacing.two,
    zIndex: 100,
  },
  selector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.two,
    borderWidth: 1,
    borderRadius: 0,
  },
  selectorText: {
    fontSize: 15,
    fontWeight: '500',
  },
  arrow: {
    fontSize: 12,
  },
  dropdown: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    borderWidth: 1,
    borderTopWidth: 0,
  },
  option: {
    padding: Spacing.two,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  optionText: {
    fontSize: 15,
  },
});

export default Dropdown;