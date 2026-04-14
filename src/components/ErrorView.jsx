import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function ErrorView({message, onRetry, colors}) {
  return (
    <View style={[styles.container, {backgroundColor: colors.background}]}>
      <Icon name="error-outline" size={52} color={colors.textMuted} style={styles.icon} />
      <Text style={[styles.title, {color: colors.text}]}>
        Something went wrong
      </Text>
      <Text style={[styles.message, {color: colors.textSecondary}]}>
        {message}
      </Text>
      <TouchableOpacity
        style={[styles.retryBtn, {backgroundColor: colors.primary}]}
        onPress={onRetry}
        activeOpacity={0.85}>
        <Text style={styles.retryText}>Try Again</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  icon: {
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 10,
    textAlign: 'center',
  },
  message: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 28,
  },
  retryBtn: {
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 14,
  },
  retryText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});