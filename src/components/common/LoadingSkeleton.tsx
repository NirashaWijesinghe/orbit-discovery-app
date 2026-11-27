import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useAppSelector } from '../../store/hooks';
import { selectThemeColors } from '../../features/theme/themeSlice';
import { layout, spacing } from '../../features/theme/theme';

export const LoadingSkeleton: React.FC<{ count?: number }> = ({ count = 3 }) => {
  const colors = useAppSelector(selectThemeColors);

  const itemStyle: ViewStyle = {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: layout.borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  };

  const placeholderBg = colors.surfaceSubtle;

  return (
    <View style={styles.container}>
      {Array.from({ length: count }).map((_, i) => (
        <View key={i} style={itemStyle}>
          {/* Image placeholder */}
          <View
            style={[
              styles.imageSkeleton,
              { backgroundColor: placeholderBg, borderRadius: layout.borderRadius.md },
            ]}
          />
          {/* News source & date badge */}
          <View style={styles.row}>
            <View
              style={[
                styles.badgeSkeleton,
                { backgroundColor: placeholderBg, borderRadius: layout.borderRadius.xs },
              ]}
            />
            <View
              style={[
                styles.dateSkeleton,
                { backgroundColor: placeholderBg, borderRadius: layout.borderRadius.xs },
              ]}
            />
          </View>
          {/* Title line 1 */}
          <View
            style={[
              styles.lineTitle,
              { backgroundColor: placeholderBg, borderRadius: layout.borderRadius.xs },
            ]}
          />
          {/* Title line 2 */}
          <View
            style={[
              styles.lineTitleShort,
              { backgroundColor: placeholderBg, borderRadius: layout.borderRadius.xs },
            ]}
          />
          {/* Summary line */}
          <View
            style={[
              styles.lineSummary,
              { backgroundColor: placeholderBg, borderRadius: layout.borderRadius.xs },
            ]}
          />
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
  },
  imageSkeleton: {
    height: 190,
    width: '100%',
    marginBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  badgeSkeleton: {
    height: 18,
    width: 90,
  },
  dateSkeleton: {
    height: 18,
    width: 70,
  },
  lineTitle: {
    height: 20,
    width: '90%',
    marginBottom: spacing.xs,
  },
  lineTitleShort: {
    height: 20,
    width: '60%',
    marginBottom: spacing.sm,
  },
  lineSummary: {
    height: 14,
    width: '100%',
  },
});

export default LoadingSkeleton;
