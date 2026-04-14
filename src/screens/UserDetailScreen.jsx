import React, {useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  Animated,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useUsers} from '../context/userContext';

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
    '#4F6EF7', '#06B6D4', '#10B981',
    '#F59E0B', '#EF4444', '#8B5CF6',
    '#EC4899', '#14B8A6',
  ];
  return colors[name.charCodeAt(0) % colors.length];
}

function DetailRow({icon, label, value, colors, onPress, isLink}) {
  return (
    <TouchableOpacity
      activeOpacity={onPress ? 0.7 : 1}
      onPress={onPress}
      style={[
        styles.detailRow,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
      ]}>
      <View style={[styles.iconContainer, {backgroundColor: colors.primaryLight}]}>
        <Icon name={icon} size={18} color={colors.primary} />
      </View>
      <View style={styles.rowContent}>
        <Text style={[styles.rowLabel, {color: colors.textMuted}]}>{label}</Text>
        <Text
          style={[
            styles.rowValue,
            {color: isLink ? colors.primary : colors.text},
          ]}
          numberOfLines={2}>
          {value}
        </Text>
      </View>
      {isLink && (
        <Icon name="open-in-new" size={18} color={colors.primary} style={styles.externalIcon} />
      )}
    </TouchableOpacity>
  );
}

function SectionTitle({title, colors}) {
  return (
    <Text style={[styles.sectionTitle, {color: colors.textMuted}]}>{title}</Text>
  );
}

export default function UserDetailScreen({navigation, colors}) {
  const {selectedUser: user} = useUsers();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 60,
        friction: 10,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  if (!user) {
    return (
      <View style={[styles.center, {backgroundColor: colors.background}]}>
        <Text style={{color: colors.textSecondary}}>User not found.</Text>
      </View>
    );
  }

  const avatarColor = getAvatarColor(user.name);

  const handleOpenWebsite = () => {
    const url = `https://${user.website}`;
    Linking.canOpenURL(url)
      .then(supported => {
        if (supported) {
          Linking.openURL(url);
        } else {
          Alert.alert('Cannot open', `Unable to open ${url}`);
        }
      })
      .catch(() => Alert.alert('Error', 'Could not open website.'));
  };

  const handleCall = () => {
    Linking.openURL(`tel:${user.phone}`).catch(() =>
      Alert.alert('Error', 'Could not initiate call.'),
    );
  };

  const handleEmail = () => {
    Linking.openURL(`mailto:${user.email}`).catch(() =>
      Alert.alert('Error', 'Could not open email client.'),
    );
  };

  return (
    <View style={[styles.flex, {backgroundColor: colors.background}]}>
      <StatusBar
        barStyle={colors.statusBar}
        backgroundColor={colors.background}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>

        {/* Hero Avatar Card */}
        <Animated.View
          style={[
            styles.heroCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              opacity: fadeAnim,
              transform: [{translateY: slideAnim}],
            },
          ]}>
          <View style={[styles.avatarLarge, {backgroundColor: avatarColor}]}>
            <Text style={styles.initialsLarge}>{getInitials(user.name)}</Text>
          </View>

          <Text style={[styles.heroName, {color: colors.text}]}>
            {user.name}
          </Text>
          <View style={[styles.badge, {backgroundColor: colors.primaryLight}]}>
            <Text style={[styles.badgeText, {color: colors.primary}]}>
              @{user.username}
            </Text>
          </View>

          <View style={[styles.companyPill, {backgroundColor: colors.surfaceVariant}]}>
            <Icon name="business" size={14} color={colors.textSecondary} style={styles.companyIcon} />
            <Text style={[styles.companyName, {color: colors.textSecondary}]}>
              {user.company.name}
            </Text>
          </View>
        </Animated.View>

        {/* Contact Section */}
        <Animated.View style={{opacity: fadeAnim, transform: [{translateY: slideAnim}]}}>
          <SectionTitle title="CONTACT INFO" colors={colors} />

          <DetailRow
            icon="email"
            label="Email Address"
            value={user.email}
            colors={colors}
            onPress={handleEmail}
            isLink
          />
          <DetailRow
            icon="phone"
            label="Phone Number"
            value={user.phone}
            colors={colors}
            onPress={handleCall}
            isLink
          />
          <DetailRow
            icon="language"
            label="Website"
            value={user.website}
            colors={colors}
            onPress={handleOpenWebsite}
            isLink
          />
        </Animated.View>

        {/* Address Section */}
        <Animated.View style={{opacity: fadeAnim, transform: [{translateY: slideAnim}]}}>
          <SectionTitle title="ADDRESS" colors={colors} />

          <DetailRow
            icon="place"
            label="City"
            value={`${user.address.city}, ${user.address.zipcode}`}
            colors={colors}
          />
          <DetailRow
            icon="home"
            label="Street"
            value={`${user.address.street}, ${user.address.suite}`}
            colors={colors}
          />
        </Animated.View>

        {/* Company Section */}
        <Animated.View style={{opacity: fadeAnim, transform: [{translateY: slideAnim}]}}>
          <SectionTitle title="COMPANY" colors={colors} />

          <DetailRow
            icon="business"
            label="Company Name"
            value={user.company.name}
            colors={colors}
          />
          <DetailRow
            icon="work-outline"
            label="Catch Phrase"
            value={user.company.catchPhrase}
            colors={colors}
          />
        </Animated.View>

        <View style={styles.bottomPad} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {flex: 1},
  center: {flex: 1, alignItems: 'center', justifyContent: 'center'},
  scrollContent: {
    paddingBottom: 40,
  },
  heroCard: {
    margin: 16,
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    borderWidth: 1.5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
  },
  avatarLarge: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  initialsLarge: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  heroName: {
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: 0.2,
  },
  badge: {
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 14,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  companyPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    gap: 6,
  },
  companyIcon: { marginRight: 6 },
  companyName: {
    fontSize: 13,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginHorizontal: 20,
    marginTop: 22,
    marginBottom: 10,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 10,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1.5,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowContent: {flex: 1, marginLeft: 14},
  rowLabel: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: 3,
  },
  rowValue: {
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
  },
  externalIcon: {
    marginLeft: 8,
  },
  bottomPad: {height: 20},
});