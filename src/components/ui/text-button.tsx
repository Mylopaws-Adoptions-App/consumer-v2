import React from 'react';
import {
  ActivityIndicator,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
} from 'react-native';
import { cn } from '@/lib/tw-utils';

type MylopawsTextButtonProps = TouchableOpacityProps & {
  title: string;
  isLoading?: boolean;
  variant?: 'primary' | 'outline' | 'link' | 'permalink';
  textClasses?: string;
};

export const MylopawsTextButton: React.FC<MylopawsTextButtonProps> = ({
  title,
  isLoading = false,
  variant = 'primary',
  className,
  disabled = false,
  ...props
}) => {
  const isLinkVariant = variant === 'link' || variant === 'permalink';

  const baseStyles = cn(
    'flex flex-row items-center justify-center gap-2',
    !isLinkVariant && 'w-full h-14 rounded-2xl'
  );

  const variantStyles = {
    primary: cn('bg-primary', (disabled || isLoading) && 'bg-[#A1A1A1]'),
    outline: cn(
      'bg-transparent border-2 border-primary',
      (disabled || isLoading) && 'border-[#A1A1A1]'
    ),
    link: 'bg-transparent',
    permalink: 'bg-transparent',
  };

  const textStyles = {
    primary: cn('text-white font-bold'),
    outline: cn('text-primary', (disabled || isLoading) && 'text-[#A1A1A1]'),
    link: cn('text-primary', (disabled || isLoading) && 'text-[#A1A1A1]'),
    permalink: cn(
      'text-primary underline',
      (disabled || isLoading) && 'text-[#A1A1A1]'
    ),
  };

  const containerStyles = cn(baseStyles, variantStyles[variant], className);

  return (
    <TouchableOpacity
      className={containerStyles}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <ActivityIndicator
          color={isLinkVariant || variant === 'outline' ? '#primary' : '#fff'}
          size="small"
        />
      )}
      <Text
        className={cn(
          'text-base font-semibold',
          textStyles[variant],
          props.textClasses
        )}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};
