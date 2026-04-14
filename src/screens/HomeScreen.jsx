import React, {useEffect, useCallback} from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  StatusBar,
  Text,
  RefreshControl,
} from 'react-native';
import {useUsers} from '../context/userContext';
import UserCard from '../components/UserCard';
import SkeletonCard from '../components/SkeletonCard';
import SearchBar from '../components/SearchBar';
import ErrorView from '../components/ErrorView';
import EmptyState from '../components/EmptyState';

const SKELETON_COUNT = 6;

export default function HomeScreen({navigation, colors}) {
  const {
    filteredUsers,
    loading,
    error,
    searchQuery,
    fetchUsers,
    setSearch,
    setSelectedUser,
  } = useUsers();

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleCardPress = useCallback(
    user => {
      setSelectedUser(user);
      navigation.navigate('UserDetail', {userId: user.id});
    },
    [navigation, setSelectedUser],
  );

  const renderUser = useCallback(
    ({item}) => (
      <UserCard user={item} onPress={handleCardPress} colors={colors} />
    ),
    [handleCardPress, colors],
  );

  const keyExtractor = useCallback(item => String(item.id), []);

  const ListHeader = useCallback(
    () => (
      <View>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearch}
          colors={colors}
        />
        {!loading && !error && (
          <Text style={[styles.countText, {color: colors.textMuted}]}>
            {filteredUsers.length} user{filteredUsers.length !== 1 ? 's' : ''}
            {searchQuery ? ' found' : ''}
          </Text>
        )}
      </View>
    ),
    [searchQuery, setSearch, colors, filteredUsers.length, loading, error],
  );

  if (error) {
    return (
      <View style={[styles.flex, {backgroundColor: colors.background}]}>
        <StatusBar barStyle={colors.statusBar} backgroundColor={colors.background} />
        <ErrorView message={error} onRetry={fetchUsers} colors={colors} />
      </View>
    );
  }

  return (
    <View style={[styles.flex, {backgroundColor: colors.background}]}>
      <StatusBar
        barStyle={colors.statusBar}
        backgroundColor={colors.background}
      />
      {loading ? (
        <View style={styles.flex}>
          <View
            style={[
              styles.searchPlaceholder,
              {backgroundColor: colors.skeleton, borderColor: colors.border},
            ]}
          />
          <FlatList
            data={Array.from({length: SKELETON_COUNT}, (_, i) => i)}
            keyExtractor={i => String(i)}
            renderItem={() => <SkeletonCard colors={colors} />}
            scrollEnabled={false}
            contentContainerStyle={styles.listContent}
          />
        </View>
      ) : (
        <FlatList
          data={filteredUsers}
          keyExtractor={keyExtractor}
          renderItem={renderUser}
          ListHeaderComponent={ListHeader}
          ListEmptyComponent={
            <EmptyState query={searchQuery} colors={colors} />
          }
          contentContainerStyle={
            filteredUsers.length === 0
              ? styles.emptyContent
              : styles.listContent
          }
          refreshControl={
            <RefreshControl
              refreshing={loading}
              onRefresh={fetchUsers}
              tintColor={colors.primary}
              colors={[colors.primary]}
            />
          }
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {flex: 1},
  listContent: {
    paddingBottom: 24,
  },
  emptyContent: {
    flexGrow: 1,
  },
  searchPlaceholder: {
    height: 50,
    borderRadius: 14,
    borderWidth: 1.5,
    marginHorizontal: 16,
    marginVertical: 18,
  },
  countText: {
    fontSize: 12,
    fontWeight: '500',
    marginHorizontal: 20,
    marginBottom: 4,
    letterSpacing: 0.2,
  },
});