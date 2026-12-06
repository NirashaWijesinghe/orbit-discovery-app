import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useGetArticleByIdQuery } from '../../api/apiSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { selectThemeColors, selectThemeMode } from '../theme/themeSlice';
import {
  toggleFavourite,
  selectIsFavourite,
} from '../favourites/favouritesSlice';
import { shareItem } from '../../services/shareService';
import { layout, typography, spacing } from '../theme/theme';
import Icon from '../../components/common/Icon';
import Button from '../../components/common/Button';
import ErrorRetry from '../../components/common/ErrorRetry';
import LoadingSkeleton from '../../components/common/LoadingSkeleton';
import { formatDate } from '../../utils/dateUtils';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Details'>;

export const DetailsScreen: React.FC<Props> = ({ route, navigation }) => {
  const { id } = route.params;
  const dispatch = useAppDispatch();
  const colors = useAppSelector(selectThemeColors);
  const themeMode = useAppSelector(selectThemeMode);
  const insets = useSafeAreaInsets();

  const {
    data: article,
    isLoading,
    isError,
    refetch,
  } = useGetArticleByIdQuery(id);

  const numericId = typeof id === 'string' ? parseInt(id, 10) : id;
  const isFav = useAppSelector(selectIsFavourite(numericId));

  const handleToggleFav = () => {
    if (article) {
      dispatch(toggleFavourite(article));
    }
  };

  const handleShare = () => {
    if (article) {
      shareItem({
        id: article.id,
        title: article.title,
        summary: article.summary,
      });
    }
  };

  const handleOpenSourceUrl = async () => {
    if (article?.url) {
      const supported = await Linking.canOpenURL(article.url);
      if (supported) {
        await Linking.openURL(article.url);
      }
    }
  };

  if (isLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <StatusBar barStyle={themeMode === 'dark' ? 'light-content' : 'dark-content'} />
        <LoadingSkeleton count={2} />
      </View>
    );
  }

  if (isError || !article) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <StatusBar barStyle={themeMode === 'dark' ? 'light-content' : 'dark-content'} />
        <ErrorRetry
          title="Could not load article"
          message={`Unable to fetch discovery details for ID #${id}.`}
          onRetry={() => refetch()}
        />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar barStyle={themeMode === 'dark' ? 'light-content' : 'dark-content'} />
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: spacing.xxl + insets.bottom },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.imageWrapper}>
          {article.image_url ? (
            <Image
              source={{ uri: article.image_url }}
              style={styles.heroImage}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.placeholderHero, { backgroundColor: colors.surfaceSubtle }]}>
              <Icon name="compass" size={60} color={colors.textMuted} />
            </View>
          )}

          <View style={[styles.topActionsRow, { top: Math.max(insets.top, spacing.md) + spacing.sm }]}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => navigation.goBack()}
              style={[styles.floatingActionBtn, { backgroundColor: 'rgba(15, 23, 42, 0.75)' }]}
              accessibilityLabel="Go back"
            >
              <Icon name="arrow-left" size={20} color="#FFFFFF" />
            </TouchableOpacity>

            <View style={styles.rightFloatGroup}>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={handleShare}
                style={[styles.floatingActionBtn, { backgroundColor: 'rgba(15, 23, 42, 0.75)' }]}
                accessibilityLabel="Share Article"
              >
                <Icon name="share-2" size={19} color="#FFFFFF" />
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={handleToggleFav}
                style={[styles.floatingActionBtn, { backgroundColor: 'rgba(15, 23, 42, 0.75)' }]}
                accessibilityLabel="Toggle Favourite"
              >
                <Icon
                  name="heart"
                  size={20}
                  color={isFav ? colors.favourite : '#FFFFFF'}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.bodyContainer}>
          <View style={styles.badgeRow}>
            <View style={[styles.categoryBadge, { backgroundColor: colors.badgeBackground }]}>
              <Icon name="globe" size={12} color={colors.primary} />
              <Text style={[styles.categoryText, { color: colors.primary }]}>
                {article.news_site || 'Space News'}
              </Text>
            </View>

            <View style={[styles.deepLinkBadge, { backgroundColor: colors.surfaceSubtle }]}>
              <Icon name="link" size={12} color={colors.accent} />
              <Text style={[styles.deepLinkText, { color: colors.accent }]}>
                orbit://item/{article.id}
              </Text>
            </View>
          </View>

          <Text style={[styles.title, { color: colors.textPrimary }]}>
            {article.title}
          </Text>

          <View style={[styles.metaBar, { borderBottomColor: colors.border }]}>
            <View style={styles.metaItem}>
              <Icon name="calendar" size={14} color={colors.textMuted} />
              <Text style={[styles.metaText, { color: colors.textMuted }]}>
                {formatDate(article.published_at)}
              </Text>
            </View>

            {article.authors?.[0]?.name ? (
              <View style={styles.metaItem}>
                <Icon name="user" size={14} color={colors.textMuted} />
                <Text style={[styles.metaText, { color: colors.textMuted }]}>
                  {article.authors[0].name}
                </Text>
              </View>
            ) : null}
          </View>

          <Text style={[styles.sectionHeading, { color: colors.textPrimary }]}>
            Discovery Overview
          </Text>
          <Text style={[styles.summaryText, { color: colors.textSecondary }]}>
            {article.summary}
          </Text>

          <View style={styles.bottomButtons}>
            <Button
              title="Share Discovery (Deep Link)"
              iconName="share-2"
              onPress={handleShare}
              variant="primary"
              fullWidth
              style={styles.actionBtn}
            />

            <Button
              title={isFav ? 'Remove from Favourites' : 'Add to Favourites'}
              iconName="heart"
              onPress={handleToggleFav}
              variant={isFav ? 'danger' : 'outline'}
              fullWidth
              style={styles.actionBtn}
            />

            {article.url ? (
              <Button
                title="Read Full Story on Web"
                iconName="external-link"
                onPress={handleOpenSourceUrl}
                variant="secondary"
                fullWidth
                style={styles.actionBtn}
              />
            ) : null}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: spacing.xxl,
  },
  imageWrapper: {
    height: 300,
    width: '100%',
    position: 'relative',
    backgroundColor: '#0F172A',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  placeholderHero: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topActionsRow: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.md,
    right: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rightFloatGroup: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  floatingActionBtn: {
    width: layout.minTouchTarget,
    height: layout.minTouchTarget,
    borderRadius: layout.minTouchTarget / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bodyContainer: {
    padding: spacing.lg,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: layout.borderRadius.xs,
  },
  categoryText: {
    fontSize: typography.xs,
    fontWeight: '700',
  },
  deepLinkBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: layout.borderRadius.xs,
  },
  deepLinkText: {
    fontSize: typography.xs,
    fontWeight: '600',
  },
  title: {
    fontSize: typography.xxl,
    fontWeight: '800',
    lineHeight: 32,
    marginBottom: spacing.md,
  },
  metaBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    marginBottom: spacing.lg,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: typography.sm,
  },
  sectionHeading: {
    fontSize: typography.lg,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  summaryText: {
    fontSize: typography.md,
    lineHeight: 26,
    marginBottom: spacing.xl,
  },
  bottomButtons: {
    gap: spacing.sm,
  },
  actionBtn: {
    marginBottom: spacing.xs,
  },
});

export default DetailsScreen;
