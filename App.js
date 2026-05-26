import React, { useCallback, useEffect, useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import TrackPlayer, {
  Capability,
  State,
  usePlaybackState,
} from "react-native-track-player";
import * as SplashScreen from "expo-splash-screen";
import {
  useFonts,
  Poppins_400Regular,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from "@expo-google-fonts/poppins";
import { LinearGradient } from "expo-linear-gradient";
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

import ContatoScreen from "./src/screens/ContatoScreen";
import SobreScreen from "./src/screens/SobreScreen";

import WavesBackground from "./src/components/WavesBackground";
import { COLORS, SPACING } from "./src/utils/constants";
import ui from "./src/utils/ui";
import Header from "./src/components/Header";
import Logo from "./src/components/Logo";
import PlayerWrapper from "./src/components/PlayerWrapper";
import NowPlayingCard from "./src/components/NowPlayingCard";

SplashScreen.preventAutoHideAsync().catch(() => {});

const TABS = {
  PRINCIPAL: "principal",
  SOBRE: "sobre",
  CONTATO: "contato",
};

function AppContent() {
  const insets = useSafeAreaInsets();  
  const [activeTab, setActiveTab] = useState(TABS.PRINCIPAL);

  const [fontsLoaded, fontError] = useFonts({
    Poppins_400Regular,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsLoaded, fontError]);


  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <LinearGradient
      colors={[COLORS.BGTOP, COLORS.BGBOTTOM]}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
        <StatusBar style="light" backgroundColor="transparent" translucent />

        <View style={styles.screenContent}>
          {activeTab === TABS.PRINCIPAL ? (
            <>
              <Header />
              <Logo />
              <PlayerWrapper />    

              <NowPlayingCard />
            </>
          ) : activeTab === TABS.SOBRE ? (
            <SobreScreen
              embedded
              onBack={() => setActiveTab(TABS.PRINCIPAL)}
            />
          ) : (
            <ContatoScreen
              embedded
              onBack={() => setActiveTab(TABS.PRINCIPAL)}
            />
          )}
        </View>

        <View
          style={[
            styles.bottomNav,
            {
              minHeight: ui.bottomMinHeight,
              paddingTop: ui.bottomPadTop,
              paddingBottom: insets.bottom,
            },
          ]}
        >
          <TouchableOpacity
            style={styles.navItem}
            onPress={() => setActiveTab(TABS.PRINCIPAL)}
          >
            <Ionicons
              name="home"
              size={ui.navIcon}
              color={
                activeTab === TABS.PRINCIPAL ? COLORS.PRIMARY : COLORS.TEXTGRAY
              }
            />
            <Text
              style={[
                styles.navText,
                { fontSize: ui.navText, marginTop: ui.navTextTop },
                activeTab === TABS.PRINCIPAL && { color: COLORS.PRIMARY },
              ]}
              maxFontSizeMultiplier={1.2}
            >
              Principal
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => setActiveTab(TABS.SOBRE)}
          >
            <Ionicons
              name="information-circle-outline"
              size={ui.navIcon}
              color={activeTab === TABS.SOBRE ? COLORS.PRIMARY : COLORS.TEXTGRAY}
            />
            <Text
              style={[
                styles.navText,
                { fontSize: ui.navText, marginTop: ui.navTextTop },
                activeTab === TABS.SOBRE && { color: COLORS.PRIMARY },
              ]}
              maxFontSizeMultiplier={1.2}
            >
              Sobre
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => setActiveTab(TABS.CONTATO)}
          >
            <Ionicons
              name="mail-outline"
              size={ui.navIcon}
              color={
                activeTab === TABS.CONTATO ? COLORS.PRIMARY : COLORS.TEXTGRAY
              }
            />
            <Text
              style={[
                styles.navText,
                { fontSize: ui.navText, marginTop: ui.navTextTop },
                activeTab === TABS.CONTATO && { color: COLORS.PRIMARY },
              ]}
              maxFontSizeMultiplier={1.2}
            >
              Contato
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  screenContent: {
    flex: 1,
  },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    minHeight: 70,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.CARDBG,
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
  },
  navText: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 10,
    marginTop: 4,
    color: COLORS.TEXTGRAY,
  },
});
