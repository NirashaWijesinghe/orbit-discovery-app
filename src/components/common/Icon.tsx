import React from 'react';
import Feather from 'react-native-vector-icons/Feather';

export interface IconProps {
  name: string;
  size?: number;
  color?: string;
  style?: any;
}

/**
 * Common Icon component enforcing Feather icons across the entire app
 * as explicitly required by the assignment guidelines.
 */
export const Icon: React.FC<IconProps> = ({
  name,
  size = 20,
  color = '#94A3B8',
  style,
}) => {
  return <Feather name={name} size={size} color={color} style={style} />;
};

export default Icon;
