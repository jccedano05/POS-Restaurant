import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '../../lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    const getStyles = () => {
      const base = {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '8px',
        fontWeight: '500',
        transition: 'all 0.2s',
        cursor: 'pointer',
        border: 'none',
      };

      const variantStyles = {
        primary: {
          backgroundColor: '#7c3aed',
          color: 'white',
        },
        secondary: {
          backgroundColor: 'transparent',
          color: '#374151',
          border: '2px solid #d1d5db',
        },
        danger: {
          backgroundColor: '#ef4444',
          color: 'white',
        },
        ghost: {
          backgroundColor: 'transparent',
          color: '#374151',
        },
      };

      const sizeStyles = {
        sm: { height: '36px', padding: '0 12px', fontSize: '14px' },
        md: { height: '44px', padding: '0 16px', fontSize: '14px' },
        lg: { height: '56px', padding: '0 24px', fontSize: '16px' },
      };

      return { ...base, ...variantStyles[variant], ...sizeStyles[size] };
    };
    
    return (
      <button
        ref={ref}
        style={getStyles()}
        className={className}
        onMouseEnter={(e) => {
          if (variant === 'primary') e.currentTarget.style.backgroundColor = '#6d28d9';
          if (variant === 'secondary') e.currentTarget.style.backgroundColor = '#f9fafb';
        }}
        onMouseLeave={(e) => {
          if (variant === 'primary') e.currentTarget.style.backgroundColor = '#7c3aed';
          if (variant === 'secondary') e.currentTarget.style.backgroundColor = 'transparent';
        }}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
