import { Image } from "expo-image";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, { FadeOut, Keyframe } from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

SplashScreen.preventAutoHideAsync();

export function CustomSplashOverlay() {
  const [isReady, setIsReady] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // ⏳ Simulating initial loading (e.g. Auth, Fonts, Storage)
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  // 🌟 Pulsing & Rotating animation for the celestial logo background
  const logoPulseKeyframe = new Keyframe({
    0: { transform: [{ scale: 0.9 }], opacity: 0.8 },
    50: { transform: [{ scale: 1.05 }], opacity: 1 },
    100: { transform: [{ scale: 1 }], opacity: 1 },
  });

  return (
    <Animated.View
      exiting={FadeOut.duration(800).withCallback((finished) => {
        "worklet";
        if (finished) {
          scheduleOnRN(setVisible, false);
        }
      })}
      style={styles.container}
    >
      <View
        style={styles.contentContainer}
        onLayout={() => {
          // Hide Native OS Splash once our React Native View is mounted
          SplashScreen.hideAsync().catch(() => {});
        }}
      >
        {/* 🌌 Celestial Circle Background Starlight Lines */}
        <View className="absolute w-[320px] h-80 rounded-full border border-tarot-gold/15 justify-center items-center">
          <View className="w-65 h-65 rounded-full border border-dashed border-tarot-gold/25" />
        </View>

        {/* ☀️ Celestial Sun & Moon Logo */}
        <Animated.View
          entering={logoPulseKeyframe.duration(1500)}
          className="relative justify-center items-center mb-6"
        >
          <Image
            source={require("@/assets/images/splash-logo.jpg")}
            style={styles.logoImage}
            contentFit="cover"
          />
        </Animated.View>

        {/* 📜 Title with Custom Text requested: "ดวงดี (DUANGDEE)" */}
        <View className="items-center gap-1">
          <Text className="text-tarot-gold text-3xl font-extrabold tracking-wider text-center">
            ดวงดี
          </Text>
          <Text className="text-tarot-gold-light text-base font-semibold tracking-widest text-center opacity-90">
            DUANGDEE TAROT
          </Text>
        </View>

        {/* 🌟 Celestial Tagline */}
        <View className="mt-16 items-center px-8">
          <Text className="text-tarot-muted text-xs tracking-widest text-center uppercase font-medium leading-5">
            DISCOVER GUIDANCE,{"\n"}CLARITY & INNER LIGHT
          </Text>
        </View>

        {/* ✨ Bottom Subtle Starlight Decoration */}
        <View className="mt-8 flex-row items-center gap-2 opacity-60">
          <View className="w-8 h-[1px] bg-tarot-gold/40" />
          <Text className="text-tarot-gold text-xs">✦</Text>
          <View className="w-8 h-[1px] bg-tarot-gold/40" />
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "#0E1015",
    zIndex: 9999,
  },
  contentContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  logoImage: {
    width: 180,
    height: 180,
    borderRadius: 90,
  },
});
