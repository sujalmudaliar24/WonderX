import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function EmptyState({ query, colors }) {
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Icon name="search-off" size={64} color={colors.textMuted} style={styles.icon} />
      <Text style={[styles.title, { color: colors.text }]}>
        {query ? 'No users found' : 'No users available'}
      </Text>
      <Text style={[styles.message, { color: colors.textMuted }]}>
        {query
          ? `We couldn't find any users matching "${query}"`
          : 'Pull down to refresh or try searching'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    minHeight: 300,
  },
  icon: {
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  message: {
    fontSize: 14,
    fontWeight: '400',
    textAlign: 'center',
    lineHeight: 20,
  },
});
