import { Pressable, PressableProps, Text } from 'react-native';

interface ButtonProps extends PressableProps {
  label: string;
  variant?: 'primary' | 'secondary';
}

export function Button({ label, variant = 'primary', className, disabled, ...props }: ButtonProps) {
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      disabled={disabled}
      className={`h-12 items-center justify-center rounded-xl ${
        isPrimary ? 'bg-primary' : 'border border-border bg-white'
      } active:opacity-80 ${disabled ? 'opacity-50' : ''} ${className ?? ''}`}
      {...props}>
      <Text className={`text-base font-semibold ${isPrimary ? 'text-white' : 'text-ink'}`}>{label}</Text>
    </Pressable>
  );
}
