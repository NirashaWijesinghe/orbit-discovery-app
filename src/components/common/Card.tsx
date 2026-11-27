import React from 'react';
import { View, ViewProps, ViewStyle } from 'react-native';
import { useAppSelector } from '../../store/hooks';
import { selectThemeColors } from '../../features/theme/themeSlice';
import { layout, spacing } from '../../features/theme/theme';

export interface CardProps extends ViewProps {
  elevated?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, style, ...rest }) => {
  const colors = useAppSelector(selectThemeColors);

  const cardStyle: ViewStyle = {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: layout.borderRadius.lg,
    padding: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  };

  return (
    <View style={[cardStyle, style]} {...rest}>
      {children}
    </View>
  );
};

export default Card;
