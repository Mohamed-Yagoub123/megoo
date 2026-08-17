import * as React from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { theme } from "../../theme";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "dangerOutline";

type Props = PressableProps & {
  label: string;
  variant?: Variant;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function PrimaryButton({
  label,
  variant = "primary",
  loading,
  disabled,
  style,
  ...rest
}: Props) {
  const isDisabled = Boolean(disabled || loading);

  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        variant === "primary" && styles.primary,
        variant === "secondary" && styles.secondary,
        variant === "ghost" && styles.ghost,
        variant === "danger" && styles.danger,
        variant === "dangerOutline" && styles.dangerOutline,
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator
          color={
            variant === "primary" || variant === "danger" ? theme.white : theme.primary
          }
        />
      ) : (
        <Text
          style={[
            styles.label,
            variant === "primary" && styles.labelOnPrimary,
            variant === "secondary" && styles.labelOnSecondary,
            variant === "ghost" && styles.labelGhost,
            variant === "danger" && styles.labelOnPrimary,
            variant === "dangerOutline" && styles.labelDanger,
          ]}
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 52,
    borderRadius: theme.radiusMd,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: theme.space.lg,
  },
  primary: {
    backgroundColor: theme.primary,
  },
  secondary: {
    backgroundColor: theme.white,
  },
  ghost: {
    backgroundColor: "transparent",
  },
  danger: {
    backgroundColor: theme.danger,
  },
  dangerOutline: {
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: theme.danger,
  },
  pressed: { opacity: 0.9, transform: [{ scale: 0.985 }] },
  disabled: { opacity: 0.55 },
  label: {
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  labelOnPrimary: { color: theme.white },
  labelOnSecondary: { color: theme.primary },
  labelGhost: { color: theme.muted, textDecorationLine: "underline" },
  labelDanger: { color: theme.danger },
});
