import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { Article } from '../api/types';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectThemeColors } from '../features/theme/themeSlice';
import {
  toggleFavourite,
  selectIsFavourite,
} from '../features/favourites/favouritesSlice';
import { shareItem } from '../services/shareService';
import { layout, typography, spacing } from '../features/theme/theme';
import Icon from './common/Icon';
import { formatRelativeTime } from '../utils/dateUtils';

export interface ArticleCardProps {
  article: Article;
  onPress: () => void;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, onPress }) => {
  const dispatch = useAppDispatch();
  const colors = useAppSelector(selectThemeColors);
  const isFav = useAppSelector(selectIsFavourite(article.id));

  const handleToggleFav = (e: any) => {
    e?.stopPropagation?.();
    dispatch(toggleFavourite(article));
  };

  const handleShare = (e: any) => {
    e?.stopPropagation?.();
    shareItem({
      id: article.id,
      title: article.title,
      summary: article.summary,
    });
  };

  const cardStyle: ViewStyle = {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: layout.borderRadius.lg,
    overflow: 'hidden',
    marginBottom: spacing.md,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  };

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={onPress}
      style={cardStyle}
    >
      {/* Cover Image */}
      <View style={styles.imageContainer}>
        {article.image_url ? (
          <Image
            source={{ uri: article.image_url }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.placeholderImage, { backgroundColor: colors.surfaceSubtle }]}>
            <Icon name="compass" size={40} color={colors.textMuted} />
          </View>
        )}

        {/* Source Badge */}
        <View style={[styles.sourceBadge, { backgroundColor: 'rgba(15, 23, 42, 0.82)' }]}>
          <Text style={styles.sourceText}>{article.news_site || 'Space News'}</Text>
        </View>

        {/* Top-Right Action Buttons: Favourite & Share */}
        <View style={styles.actionOverlay}>
          {/* Share Button (Twist feature quick action) */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleShare}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            style={[styles.actionIconButton, { backgroundColor: 'rgba(15, 23, 42, 0.8)' }]}
          >
            <Icon name="share-2" size={17} color="#FFFFFF" />
          </TouchableOpacity>

          {/* Favourite Button */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleToggleFav}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            style={[styles.actionIconButton, { backgroundColor: 'rgba(15, 23, 42, 0.8)' }]}
          >
            <Icon
              name="heart"
              size={18}
              color={isFav ? colors.favourite : '#FFFFFF'}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Body Content */}
      <View style={styles.contentContainer}>
        <View style={styles.metaRow}>
          <View style={styles.iconMeta}>
            <Icon name="clock" size={13} color={colors.textMuted} />
            <Text style={[styles.dateText, { color: colors.textMuted }]}>
              {formatRelativeTime(article.published_at)}
            </Text>
          </View>

          {article.authors?.[0]?.name ? (
            <View style={styles.iconMeta}>
              <Icon name="user" size={13} color={colors.textMuted} />
              <Text
                style={[styles.authorText, { color: colors.textMuted }]}
                numberOfLines={1}
              >
                {article.authors[0].name}
              </Text>
            </View>
          ) : null}
        </View>

        {/* Title */}
        <Text
          style={[styles.title, { color: colors.textPrimary }]}
          numberOfLines={2}
        >
          {article.title}
        </Text>

        {/* Summary */}
        <Text
          style={[styles.summary, { color: colors.textSecondary }]}
          numberOfLines={2}
        >
          {article.summary}
        </Text>

        {/* Bottom CTA Indicator */}
        <View style={styles.footerRow}>
          <Text style={[styles.readMore, { color: colors.primary }]}>Explore discovery</Text>
          <Icon name="arrow-right" size={16} color={colors.primary} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    height: 195,
    width: '100%',
    position: 'relative',
    backgroundColor: '#1E293B',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sourceBadge: {
    position: 'absolute',
    bottom: spacing.sm,
    left: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: layout.borderRadius.xs,
  },
  sourceText: {
    color: '#F8FAFC',
    fontSize: typography.xs,
    fontWeight: '600',
  },
  actionOverlay: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    flexDirection: 'row',
    gap: spacing.xs,
  },
  actionIconButton: {
    width: layout.minTouchTarget, // 48dp minimum touch target
    height: layout.minTouchTarget,
    borderRadius: layout.minTouchTarget / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentContainer: {
    padding: spacing.md,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  iconMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dateText: {
    fontSize: typography.xs,
  },
  authorText: {
    fontSize: typography.xs,
    maxWidth: 150,
  },
  title: {
    fontSize: typography.md,
    fontWeight: '700',
    lineHeight: 22,
    marginBottom: spacing.xs,
  },
  summary: {
    fontSize: typography.sm,
    lineHeight: 19,
    marginBottom: spacing.sm,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  readMore: {
    fontSize: typography.sm,
    fontWeight: '600',
  },
});

export default ArticleCard;
