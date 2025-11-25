/**
 * ActionButton Component
 * Modern, rounded action buttons with hover effects
 */

import { Button, type ButtonProps } from 'antd';
import { createStyles } from 'antd-style';
import React from 'react';
import { HertaAnimations } from '@/themes/animations';
import { HertaDesignTokens } from '@/themes/herta-tokens';

interface ActionButtonProps extends Omit<ButtonProps, 'variant'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'text';
  gradient?: boolean;
  glow?: boolean;
}

const useStyles = createStyles(({ token, css }) => {
  const { color, shadow, spacing } = HertaDesignTokens;

  return {
    button: css`
      border-radius: 10px;
      font-weight: 500;
      height: 40px;
      padding: 0 20px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: ${spacing.xs}px;
      transition: ${HertaAnimations.transition.all};
      border: none;

      &:not(:disabled):hover {
        transform: translateY(-2px);
      }

      &.variant-primary {
        background: ${color.primary[600]};
        color: white;
        box-shadow: ${shadow.sm};

        &:hover:not(:disabled) {
          background: ${color.primary[700]};
          box-shadow: ${shadow.md};
        }

        &:active:not(:disabled) {
          background: ${color.primary[800]};
        }

        &.gradient {
          background: linear-gradient(
            135deg,
            ${color.primary[600]} 0%,
            ${color.secondary[600]} 100%
          );

          &:hover:not(:disabled) {
            background: linear-gradient(
              135deg,
              ${color.primary[700]} 0%,
              ${color.secondary[700]} 100%
            );
          }
        }

        &.glow:hover:not(:disabled) {
          box-shadow: 0 8px 24px rgba(124, 58, 237, 0.4);
        }
      }

      &.variant-secondary {
        background: ${color.secondary[600]};
        color: white;
        box-shadow: ${shadow.sm};

        &:hover:not(:disabled) {
          background: ${color.secondary[700]};
          box-shadow: ${shadow.md};
        }

        &:active:not(:disabled) {
          background: ${color.secondary[800]};
        }
      }

      &.variant-outline {
        background: transparent;
        border: 2px solid ${color.primary[600]};
        color: ${color.primary[600]};

        &:hover:not(:disabled) {
          background: ${color.primary[50]};
          border-color: ${color.primary[700]};
          color: ${color.primary[700]};
        }

        &:active:not(:disabled) {
          background: ${color.primary[100]};
        }
      }

      &.variant-ghost {
        background: ${color.neutral[100]};
        color: ${color.neutral[700]};

        &:hover:not(:disabled) {
          background: ${color.neutral[200]};
          color: ${color.neutral[900]};
        }

        &:active:not(:disabled) {
          background: ${color.neutral[300]};
        }
      }

      &.variant-text {
        background: transparent;
        color: ${color.primary[600]};

        &:hover:not(:disabled) {
          background: ${color.primary[50]};
          color: ${color.primary[700]};
        }

        &:active:not(:disabled) {
          background: ${color.primary[100]};
        }
      }

      &:disabled {
        background: ${color.neutral[100]};
        color: ${color.neutral[400]};
        cursor: not-allowed;
        opacity: 0.6;
        transform: none !important;
      }
    `,

    iconOnly: css`
      width: 40px;
      padding: 0;
    `,

    large: css`
      height: 48px;
      font-size: 16px;
      padding: 0 24px;
      border-radius: 12px;

      &.iconOnly {
        width: 48px;
      }
    `,

    small: css`
      height: 32px;
      font-size: 13px;
      padding: 0 16px;
      border-radius: 8px;

      &.iconOnly {
        width: 32px;
      }
    `,
  };
});

export const ActionButton: React.FC<ActionButtonProps> = ({
  variant = 'primary',
  gradient = false,
  glow = false,
  size = 'middle',
  icon,
  children,
  className = '',
  ...props
}) => {
  const { styles, cx } = useStyles();

  const isIconOnly = icon && !children;

  const classNames = [styles.button, `variant-${variant}`];

  if (gradient) classNames.push('gradient');
  if (glow) classNames.push('glow');
  if (isIconOnly) classNames.push(styles.iconOnly);
  if (size === 'large') classNames.push(styles.large);
  if (size === 'small') classNames.push(styles.small);
  if (className) classNames.push(className);

  const buttonClasses = cx(...classNames);

  return (
    <Button className={buttonClasses} icon={icon} {...props}>
      {children}
    </Button>
  );
};

export default ActionButton;
