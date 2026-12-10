import React, { useCallback, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ListRenderItem,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Task, TaskStats } from '../types';
import { useTasksContext } from '../contexts/TasksContext';
import { useQuote } from '../hooks/useQuote';
import { TaskCard } from '../components/TaskCard';
import { EmptyState } from '../components/EmptyState';
import { SearchBar } from '../components/SearchBar';
import { ListHeader } from '../components/ListHeader';
import { colors, spacing, typography, borderRadius } from '../constants/theme';

export default function TaskListScreen() {
  const router = useRouter();
  const {
    tasks,
    isLoading,
    searchQuery,
    filter,
    stats,
    setSearchQuery,
    setFilter,
    toggleTask,
    deleteTask,
  } = useTasksContext();
  const { quote, isLoading: quoteLoading, error: quoteError, refresh: refreshQuote } = useQuote();

  const visibleStats = useMemo<TaskStats>(
    () => ({
      total: tasks.length,
      pending: tasks.filter((t) => t.status === 'pending').length,
      completed: tasks.filter((t) => t.status === 'completed').length,
    }),
    [tasks],
  );

  const renderItem = useCallback<ListRenderItem<Task>>(
    ({ item }) => <TaskCard task={item} onToggle={toggleTask} onDelete={deleteTask} />,
    [toggleTask, deleteTask],
  );

  const renderHeader = useCallback(
    () => (
      <ListHeader
        quote={quote}
        quoteLoading={quoteLoading}
        quoteError={quoteError}
        onRefreshQuote={refreshQuote}
        filter={filter}
        stats={stats}
        visibleStats={visibleStats}
        onFilterChange={setFilter}
      />
    ),
    [quote, quoteLoading, quoteError, refreshQuote, filter, stats, visibleStats, setFilter],
  );

  const getEmptyVariant = () => {
    if (stats.total === 0) return 'no-tasks' as const;
    if (searchQuery) return 'no-results' as const;
    return 'no-filtered' as const;
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>My Tasks</Text>
          {stats.total > 0 && (
            <Text style={styles.headerSubtitle}>
              {stats.pending} task{stats.pending !== 1 ? 's' : ''} remaining
            </Text>
          )}
        </View>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/task/new')}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Add task"
        >
          <Ionicons name="add" size={24} color={colors.text.inverse} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchWrapper}>
        <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={<EmptyState variant={getEmptyVariant()} />}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={quoteLoading}
            onRefresh={refreshQuote}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.background,
  },
  headerTitle: {
    ...typography.h1,
    color: colors.text.primary,
  },
  headerSubtitle: {
    ...typography.caption,
    color: colors.text.muted,
    marginTop: 2,
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchWrapper: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xxl,
  },
  separator: {
    height: spacing.sm,
  },
});
