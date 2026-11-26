import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TextInputProps,
  StyleSheet,
  TouchableOpacity,
  TextStyle,
  ViewStyle,
} from 'react-native';
import { useAppSelector } from '../../store/hooks';
import { selectThemeColors } from '../../features/theme/themeSlice';
import { layout, typography, spacing } from '../../features/theme/theme';
import Icon from './Icon';

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: string;
  isPassword?: boolean;
  containerStyle?: ViewStyle;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  isPassword = false,
  containerStyle,
  style,
  ...rest
}) => {
  const colors = useAppSelector(selectThemeColors);
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const inputContainerStyle: ViewStyle = {
    backgroundColor: colors.inputBackground,
    borderColor: error ? colors.danger : isFocused ? colors.primary : colors.border,
    borderWidth: 1.5,
    borderRadius: layout.borderRadius.md,
    minHeight: layout.minTouchTarget, // >= 48dp touch target
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  };

  const textInputStyle: TextStyle = {
    flex: 1,
    color: colors.textPrimary,
    fontSize: typography.md,
    paddingVertical: spacing.sm,
  };

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label && (
        <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
      )}
      <View style={inputContainerStyle}>
        {leftIcon && (
          <Icon
            name={leftIcon}
            size={18}
            color={isFocused ? colors.primary : colors.textMuted}
            style={styles.leftIcon}
          />
        )}
        <TextInput
          placeholderTextColor={colors.placeholder}
          secureTextEntry={isPassword && !showPassword}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={[textInputStyle, style]}
          {...rest}
        />
        {isPassword && (
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            style={styles.passwordToggle}
          >
            <Icon
              name={showPassword ? 'eye-off' : 'eye'}
              size={18}
              color={colors.textMuted}
            />
          </TouchableOpacity>
        )}
      </View>
      {error ? (
        <Text style={[styles.errorText, { color: colors.danger }]}>{error}</Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.md,
  },
  label: {
    fontSize: typography.sm,
    fontWeight: '500',
    marginBottom: spacing.xs,
  },
  leftIcon: {
    marginRight: spacing.sm,
  },
  passwordToggle: {
    padding: spacing.xs,
  },
  errorText: {
    fontSize: typography.xs,
    marginTop: spacing.xs,
  },
});

export default Input;
