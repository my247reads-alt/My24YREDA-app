import React from 'react';
import { TouchableOpacity, Text, TouchableOpacityProps } from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
}

export default function Button({ 
  title, 
  variant = 'primary', 
  size = 'medium', 
  ...props 
}: ButtonProps) {
  const baseClasses = "rounded-lg items-center justify-center";
  
  const variantClasses = {
    primary: "bg-blue-500 active:bg-blue-600",
    secondary: "bg-gray-500 active:bg-gray-600",
    outline: "bg-transparent border-2 border-blue-500"
  };
  
  const sizeClasses = {
    small: "px-4 py-2",
    medium: "px-6 py-3",
    large: "px-8 py-4"
  };
  
  const textClasses = {
    primary: "text-white font-semibold",
    secondary: "text-white font-semibold",
    outline: "text-blue-500 font-semibold"
  };
  
  const textSizeClasses = {
    small: "text-sm",
    medium: "text-base",
    large: "text-lg"
  };

  return (
    <TouchableOpacity
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]}`}
      {...props}
    >
      <Text className={`${textClasses[variant]} ${textSizeClasses[size]}`}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

