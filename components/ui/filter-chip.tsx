import { Pressable, Text } from 'react-native';

interface FilterChipProps {
  label: string;
  active?: boolean;
  onPress?: () => void;
}

export function FilterChip({ label, active, onPress }: FilterChipProps) {
  return (
    <Pressable
      onPress={onPress}
      className={`h-9 items-center justify-center rounded-full px-4 ${
        active ? 'bg-primary' : 'border border-border bg-white'
      }`}>
      <Text className={`text-sm font-medium ${active ? 'text-white' : 'text-muted'}`}>{label}</Text>
    </Pressable>
  );
}
