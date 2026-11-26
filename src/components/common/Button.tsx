import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacityProps,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import { useAppSelector } from '../../store/hooks';
import { selectThemeColors } from '../../features/theme/themeSlice';
import { layout, typography, spacing } from '../../features/theme/theme';
import Icon from './Icon';

export interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  iconName?: string;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  size = 'md',
  loading = false,
  iconName,
  iconPosition = 'left',
  fullWidth = false,
  disabled,
  style,
  ...rest
}) => {
  const colors = useAppSelector(selectThemeColors);

  const getContainerStyle = (): ViewStyle => {
    let bg = colors.primary;
    let borderColor = 'transparent';
    let borderWidth = 0;

    if (variant === 'secondary') {
      bg = colors.surfaceSubtle;
      borderColor = colors.border;
      borderWidth = 1;
    } else if (variant === 'outline') {
      bg = 'transparent';
      borderColor = colors.primary;
      borderWidth = 1.5;
    } else if (variant === 'danger') {
      bg = colors.danger;
    }

    if (disabled) {
      bg = colors.surfaceSubtle;
      borderColor = colors.border;
    }

    const paddingV = size === 'sm' ? spacing.sm : size === 'lg' ? spacing.md : 12;
    const paddingH = size === 'sm' ? spacing.md : spacing.lg;

    return {
      backgroundColor: bg,
      borderColor,
      borderWidth,
      paddingVertical: paddingV,
      paddingHorizontal: paddingH,
      minHeight: layout.minTouchTarget, // Meets >= 48dp requirement
      borderRadius: layout.borderRadius.md,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: fullWidth ? 'stretch' : 'auto',
      opacity: disabled ? 0.6 : 1,
    };
  };

  const getTextStyle = (): TextStyle => {
    let textColor = '#FFFFFF';
    if (variant === 'secondary') {
      textColor = colors.textPrimary;
    } else if (variant === 'outline') {
      textColor = colors.primary;
    }

    return {
      color: textColor,
      fontSize: size === 'sm' ? typography.sm : typography.md,
      fontWeight: '600',
    };
  };

  const iconColor =
    variant === 'outline' ? colors.primary : variant === 'secondary' ? colors.textPrimary : '#FFFFFF';

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      disabled={disabled || loading}
      style={[getContainerStyle(), style]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={iconColor} size="small" />
      ) : (
        <View style={styles.contentRow}>
          {iconName && iconPosition === 'left' && (
            <Icon name={iconName} size={18} color={iconColor} style={styles.iconLeft} />
          )}
          <Text style={getTextStyle()}>{title}</Text>
          {iconName && iconPosition === 'right' && (
            <Icon name={iconName} size={18} color={iconColor} style={styles.iconRight} />
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconLeft: {
    marginRight: spacing.sm,
  },
  iconRight: {
    marginLeft: spacing.sm,
  },
});

export default Button;
