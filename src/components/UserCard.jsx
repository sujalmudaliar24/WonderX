import React, {useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

function getInitials(name) {
  return name
    .split(' ')
    .slice(0, 2)
    .map(n => n[0])
    .join('')
    .toUpperCase();
}

function getAvatarColor(name) {
  const colors = [
    ['#4F6EF7', '#7C3AED'],
    ['#06B6D4', '#0284C7'],
    ['#10B981', '#059669'],
    ['#F59E0B', '#D97706'],
    ['#EF4444', '#DC2626'],
    ['#8B5CF6', '#7C3AED'],
    ['#EC4899', '#DB2777'],
    ['#14B8A6', '#0D9488'],
  ];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
}

function InfoRow({icon, text, colors}) {
  return (
    <View style={styles.infoRow}>
      <View style={[styles.iconWrap, {backgroundColor: colors.primaryLight}]}>
        <Icon name={icon} size={14} color={colors.primary} />
      </View>
      <Text
        style={[styles.infoText, {color: colors.textSecondary}]}
        numberOfLines={1}>
        {text}
      </Text>
    </View>
  );
}

export default function UserCard({user, onPress, colors}) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const [c1, c2] = getAvatarColor(user.name);

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 40,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 40,
    }).start();
  };

  return (
    <Animated.View style={{transform: [{scale: scaleAnim}]}}>
      <TouchableOpacity
        activeOpacity={1}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={() => onPress(user)}
        style={[
          styles.card,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            shadowColor: colors.shadow,
          },
        ]}>
        {/* Header */}
        <View style={styles.header}>
          {/* Avatar */}
          <View style={[styles.avatar, {backgroundColor: c1}]}>
            <Text style={styles.initials}>{getInitials(user.name)}</Text>
          </View>

          <View style={styles.headerInfo}>
            <Text
              style={[styles.name, {color: colors.text}]}
              numberOfLines={1}>
              {user.name}
            </Text>
            <View style={[styles.usernameBadge, {backgroundColor: colors.primaryLight}]}>
              <Text style={[styles.username, {color: colors.primary}]}>
                @{user.username}
              </Text>
            </View>
          </View>

          {/* Arrow */}
          <Icon name="chevron-right" size={24} color={colors.textMuted} style={styles.arrow} />
        </View>

        <View style={[styles.divider, {backgroundColor: colors.border}]} />

        {/* Info */}
        <InfoRow icon="email" text={user.email} colors={colors} />
        <InfoRow icon="phone" text={user.phone} colors={colors} />
        <InfoRow icon="location-city" text={user.address.city} colors={colors} />
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    padding: 18,
    marginHorizontal: 16,
    marginVertical: 8,
    borderWidth: 1.5,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  headerInfo: {
    flex: 1,
    marginLeft: 14,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.1,
    marginBottom: 5,
  },
  usernameBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  username: {
    fontSize: 12,
    fontWeight: '600',
  },
  arrow: {
    marginLeft: 8,
  },
  divider: {
    height: 1,
    marginBottom: 14,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconWrap: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 13.5,
    fontWeight: '400',
  },
});