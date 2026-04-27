import {
  Capsule,
  GlassEffectContainer,
  Host,
  HStack,
  Spacer,
  Image as UIImage,
  Text as UIText,
  ZStack,
} from '@expo/ui/swift-ui';
import {
  accessibilityLabel,
  accessibilityValue,
  Animation,
  animation,
  font,
  foregroundStyle,
  frame,
  glassEffect,
  offset,
  onTapGesture,
  opacity,
  shadow,
  zIndex,
} from '@expo/ui/swift-ui/modifiers';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet } from 'react-native';

import { useAppTheme } from '@/context/theme-context';

const PILL_H = 80;
const PILL_W = 220;
const THUMB_W = 128;
const THUMB_H = 148;
const THUMB_EDGE_OVERHANG = 22;
const CONTAINER_W = PILL_W;
const CONTAINER_H = THUMB_H;
const LABEL_INSET = 30;
const ICON_SWAP_DELAY_MS = 250;
const LABEL_FONT_SIZE = 28;
const ICON_SIZE = 38;

const ANIM_VALUE_LIGHT = 0;
const ANIM_VALUE_DARK = 1;

type ThemeToggleViewProps = {
  animValue: number;
  isDark: boolean;
  onToggle: () => void;
  thumbOffsetX: number;
  iconIsDark: boolean;
};

type PillProps = {
  isDark: boolean;
  animValue: number;
  thumbOffsetX: number;
};

type AnimatedThumbSlotProps = {
  animValue: number;
  isDark: boolean;
  thumbOffsetX: number;
  children: React.ReactNode;
  zIndexValue?: number;
};

export function ThemeToggle() {
  const { isDark, toggleTheme } = useAppTheme();
  const [iconIsDark, setIconIsDark] = useState(isDark);
  const iconSwapTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const animValue = isDark ? ANIM_VALUE_DARK : ANIM_VALUE_LIGHT;

  const thumbOffsetX = isDark ? THUMB_EDGE_OVERHANG : -THUMB_EDGE_OVERHANG;

  const scheduleIconSwap = useCallback((nextIsDark: boolean) => {
    if (iconSwapTimeout.current) {
      clearTimeout(iconSwapTimeout.current);
    }

    iconSwapTimeout.current = setTimeout(() => {
      setIconIsDark(nextIsDark);
      iconSwapTimeout.current = null;
    }, ICON_SWAP_DELAY_MS);
  }, []);

  const handleToggle = useCallback(() => {
    const nextIsDark = !isDark;
    toggleTheme();
    scheduleIconSwap(nextIsDark);
  }, [isDark, scheduleIconSwap, toggleTheme]);

  useEffect(() => {
    if (iconIsDark !== isDark && !iconSwapTimeout.current) {
      scheduleIconSwap(isDark);
    }
  }, [iconIsDark, isDark, scheduleIconSwap]);

  useEffect(() => {
    return () => {
      if (iconSwapTimeout.current) {
        clearTimeout(iconSwapTimeout.current);
      }
    };
  }, []);

  return (
    <ThemeToggleView
      animValue={animValue}
      iconIsDark={iconIsDark}
      isDark={isDark}
      onToggle={handleToggle}
      thumbOffsetX={thumbOffsetX}
    />
  );
}

function ThemeToggleView({
  animValue,
  iconIsDark,
  isDark,
  onToggle,
  thumbOffsetX,
}: ThemeToggleViewProps) {
  return (
    <Host style={styles.host} colorScheme="light">
      <ZStack
        modifiers={[
          frame({ width: CONTAINER_W, height: CONTAINER_H }),
          onTapGesture(onToggle),
          accessibilityLabel('Toggle theme'),
          accessibilityValue(isDark ? 'Dark' : 'Light'),
        ]}
      >
        <PillShadowLayers isDark={isDark} />
        <GlassPill animValue={animValue} isDark={isDark} thumbOffsetX={thumbOffsetX} />
        <ToggleLabels animValue={animValue} isDark={isDark} />
        <ToggleIcon animValue={animValue} iconIsDark={iconIsDark} isDark={isDark} thumbOffsetX={thumbOffsetX} />
      </ZStack>
    </Host>
  );
}

function PillShadowLayers({ isDark }: { isDark: boolean }) {
  return (
    <>
      <Capsule
        modifiers={[
          frame({ width: PILL_W - 8, height: PILL_H - 4 }),
          opacity(isDark ? 0.5 : 0.38),
          shadow({ color: isDark ? '#000000D9' : '#4C56688C', radius: 34, y: 30 }),
          shadow({ color: isDark ? '#0000008C' : '#66708566', radius: 18, y: 16 }),
          zIndex(-1),
        ]}
      />
      <Capsule
        modifiers={[
          frame({ width: PILL_W - 18, height: PILL_H - 12 }),
          opacity(isDark ? 0.24 : 0.44),
          shadow({ color: isDark ? '#FFFFFF38' : '#FFFFFFB3', radius: 22, y: 18 }),
          zIndex(-1),
        ]}
      />
    </>
  );
}

function GlassPill({ animValue, isDark, thumbOffsetX }: PillProps) {
  return (
    <GlassEffectContainer spacing={38}>
      <ZStack modifiers={[frame({ width: CONTAINER_W, height: CONTAINER_H })]}>
        <PillBody isDark={isDark} />
        <AnimatedThumbSlot animValue={animValue} isDark={isDark} thumbOffsetX={thumbOffsetX}>
          <MergeThumb />
        </AnimatedThumbSlot>
      </ZStack>
    </GlassEffectContainer>
  );
}

function PillBody({ isDark }: { isDark: boolean }) {
  const pillTint = isDark ? '#11151BE6' : '#E8ECF2CC';
  const pillShadow = isDark ? '#020306B3' : '#5E687A59';

  return (
    <Capsule
      modifiers={[
        glassEffect({
          glass: { variant: 'regular', interactive: true, tint: pillTint },
          shape: 'capsule',
        }),
        frame({ width: PILL_W, height: PILL_H }),
        shadow({ color: pillShadow, radius: 28, y: 20 }),
        shadow({ color: '#00000040', radius: 12, y: 6 }),
      ]}
    />
  );
}

function MergeThumb() {
  return (
    <Capsule
      modifiers={[
        glassEffect({
          glass: { variant: 'clear', interactive: true, tint: '#FFFFFF00' },
          shape: 'capsule',
        }),
        frame({ width: THUMB_W, height: THUMB_H }),
      ]}
    />
  );
}

function ToggleLabels({ animValue, isDark }: { animValue: number; isDark: boolean }) {
  return (
    <HStack
      modifiers={[
        frame({ width: PILL_W - LABEL_INSET * 2, height: PILL_H }),
        zIndex(20),
      ]}
    >
      <ToggleLabel animValue={animValue} isVisible={isDark} text="Dark" color="#A7A9AF" />
      <Spacer />
      <ToggleLabel animValue={animValue} isVisible={!isDark} text="Light" color="#FFFFFF" />
    </HStack>
  );
}

function ToggleLabel({
  animValue,
  color,
  isVisible,
  text,
}: {
  animValue: number;
  color: string;
  isVisible: boolean;
  text: string;
}) {
  return (
    <UIText
      modifiers={[
        opacity(isVisible ? 1 : 0),
        foregroundStyle(color),
        font({ size: LABEL_FONT_SIZE, weight: 'bold' }),
        animation(Animation.easeInOut({ duration: 0.18 }), animValue),
      ]}
    >
      {text}
    </UIText>
  );
}

function ToggleIcon({
  animValue,
  iconIsDark,
  isDark,
  thumbOffsetX,
}: {
  animValue: number;
  iconIsDark: boolean;
  isDark: boolean;
  thumbOffsetX: number;
}) {
  return (
    <AnimatedThumbSlot
      animValue={animValue}
      isDark={isDark}
      thumbOffsetX={thumbOffsetX}
      zIndexValue={30}
    >
      <UIImage
        systemName={iconIsDark ? 'moon.fill' : 'sun.max.fill'}
        size={ICON_SIZE}
        color="white"
        modifiers={[
          shadow({ color: '#FFFFFF8C', radius: 12 }),
          shadow({ color: '#00000099', radius: 8, y: 5 }),
        ]}
      />
    </AnimatedThumbSlot>
  );
}

function AnimatedThumbSlot({
  animValue,
  children,
  isDark,
  thumbOffsetX,
  zIndexValue,
}: AnimatedThumbSlotProps) {
  return (
    <HStack
      modifiers={[
        frame({ width: CONTAINER_W, height: CONTAINER_H }),
        animation(Animation.spring({ duration: 0.5 }), animValue),
        ...(zIndexValue === undefined ? [] : [zIndex(zIndexValue)]),
      ]}
    >
      {isDark && <Spacer />}
      <ZStack
        modifiers={[
          frame({ width: THUMB_W, height: THUMB_H }),
          offset({ x: thumbOffsetX }),
        ]}
      >
        {children}
      </ZStack>
      {!isDark && <Spacer />}
    </HStack>
  );
}

const styles = StyleSheet.create({
  host: {
    width: CONTAINER_W,
    height: CONTAINER_H,
  },
});
