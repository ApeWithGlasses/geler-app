import { View, ViewProps } from 'react-native';

export function Card({ className, ...props }: ViewProps) {
  return <View className={`rounded-2xl border border-border bg-white ${className ?? ''}`} {...props} />;
}
