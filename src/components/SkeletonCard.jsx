import React, {useEffect, useRef} from 'react';
import {Animated, StyleSheet, View} from 'react-native';

function SkeletonBox({width, height, borderRadius = 8, style, colors}) {
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: false,
        }),
        Animated.timing(shimmerAnim, {
          toValue: 0,
          duration: 900,
          useNativeDriver: false,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [shimmerAnim]);

  const bgColor = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.skeleton, colors.skeletonHighlight],
  });

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor: bgColor,
        },
        style,
      ]}
    />
  );
}

export default function SkeletonCard({colors}) {
  return (
    <View style={[styles.card, {backgroundColor: colors.card, borderColor: colors.border}]}>
      {/* Avatar + Name row */}
      <View style={styles.header}>
        <SkeletonBox
          width={52}
          height={52}
          borderRadius={26}
          colors={colors}
        />
        <View style={styles.headerText}>
          <SkeletonBox width={140} height={16} colors={colors} style={styles.mb8} />
          <SkeletonBox width={90} height={12} borderRadius={6} colors={colors} />
        </View>
      </View>

      {/* Divider */}
      <View style={[styles.divider, {backgroundColor: colors.border}]} />

      {/* Info rows */}
      <View style={styles.infoRow}>
        <SkeletonBox width={18} height={18} borderRadius={9} colors={colors} />
        <SkeletonBox width={180} height={13} borderRadius={6} colors={colors} style={styles.ml12} />
      </View>
      <View style={styles.infoRow}>
        <SkeletonBox width={18} height={18} borderRadius={9} colors={colors} />
        <SkeletonBox width={130} height={13} borderRadius={6} colors={colors} style={styles.ml12} />
      </View>
      <View style={styles.infoRow}>
        <SkeletonBox width={18} height={18} borderRadius={9} colors={colors} />
        <SkeletonBox width={100} height={13} borderRadius={6} colors={colors} style={styles.ml12} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 18,
    marginHorizontal: 16,
    marginVertical: 8,
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  headerText: {
    marginLeft: 14,
    flex: 1,
  },
  mb8: {marginBottom: 8},
  ml12: {marginLeft: 12},
  divider: {height: 1, marginBottom: 14},
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
});