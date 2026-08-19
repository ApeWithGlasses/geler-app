import { Text, TextInput, TextInputProps, View } from 'react-native';

interface TextFieldProps extends TextInputProps {
  label: string;
}

export function TextField({ label, className, ...props }: TextFieldProps) {
  return (
    <View className="gap-2">
      <Text className="text-sm text-muted">{label}</Text>
      <TextInput
        placeholderTextColor="#9CA3AF"
        className={`h-12 rounded-xl border border-border bg-white px-4 text-base text-ink ${className ?? ''}`}
        {...props}
      />
    </View>
  );
}
