import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Text,} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function SearchBar({value, onChangeText, colors}) {
  return (
    <View style={[styles.wrapper, {backgroundColor: colors.background}]}>
      <View
        style={[
          styles.container,
          {
            backgroundColor: colors.searchBg,
            borderColor: colors.border,
          },
        ]}>
        {/* Search Icon */}
        <Icon name="search" size={22} color={colors.text} style={styles.icon} />
<TextInput
          style={[styles.input, {color: colors.text}]}
          placeholder="Search by name..."
          placeholderTextColor={colors.textMuted}
          value={value}
          onChangeText={onChangeText}
          returnKeyType="search"
          clearButtonMode="while-editing"
          blurOnSubmit={false}
          onSubmitEditing={() => {}}
          autoCorrect={false}
          autoCapitalize="none"
        />
        {value.length > 0 && (
          <TouchableOpacity
            onPress={() => onChangeText('')}
            hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
            style={[styles.clearBtn, {backgroundColor: colors.textMuted}]}>
            <Icon name="close" size={14} color="#fff" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1.5,
    paddingHorizontal: 14,
    height: 50,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: 'System',
    paddingVertical: 0,
  },
  clearBtn: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
});

