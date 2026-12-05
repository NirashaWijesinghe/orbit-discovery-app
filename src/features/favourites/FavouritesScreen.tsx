import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  selectAllFavourites,
  clearAllFavourites,
} from './favouritesSlice';
import { selectThemeColors, selectThemeMode } from '../theme/themeSlice';
import { typography, spacing, layout } from '../theme/theme';
import ArticleCard from '../../components/ArticleCard';
import EmptyState from '../../components/common/EmptyState';
import Icon from '../../components/common/Icon';
import { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainTabParamList, RootStackParamList } from '../../navigation/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'FavouritesTab'>,
  NativeStackScreenProps<RootStackParamList>
>;

export const FavouritesScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const colors = useAppSelector(selectThemeColors);
  const themeMode = useAppSelector(selectThemeMode);
  const favourites = useAppSelector(selectAllFavourites);

  const handleClearAll = () => {
    if (favourites.length === 0) return;
    Alert.alert(
      'Clear Favourites',
      'Are you sure you want to remove all saved space discoveries?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: () => dispatch(clearAllFavourites()),
        },
      ]
    );
  };

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <View style={styles.topRow}>
        <View>
          <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>
            Saved Discoveries
          </Text>
          <Text style={[styles.headerSub, { color: colors.textSecondary }]}>
            {favourites.length} {favourites.length === 1 ? 'article' : 'articles'} bookmarked
          </Text>
        </View>

        {favourites.length > 0 && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleClearAll}
            style={[styles.clearBtn, { backgroundColor: colors.surfaceSubtle }]}
            accessibilityLabel="Clear all favourites"
          >
            <Icon name="trash-2" size={18} color={colors.danger} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar barStyle={themeMode === 'dark' ? 'light-content' : 'dark-content'} />
      <FlatList
        data={favourites}
        keyExtractor={item => item.id.toString()}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <ArticleCard
            article={item}
            onPress={() => navigation.navigate('Details', { id: item.id })}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            iconName="heart"
            title="No Saved Discoveries"
            description="You haven't bookmarked any space articles yet. Tap the heart icon on any discovery to save it here for offline reading."
            actionTitle="Discover Stories"
            onAction={() => navigation.navigate('HomeTab')}
          />
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xxl,
  },
  headerContainer: {
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: typography.title,
    fontWeight: '800',
  },
  headerSub: {
    fontSize: typography.sm,
    marginTop: 2,
  },
  clearBtn: {
    width: layout.minTouchTarget,
    height: layout.minTouchTarget,
    borderRadius: layout.minTouchTarget / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default FavouritesScreen;
