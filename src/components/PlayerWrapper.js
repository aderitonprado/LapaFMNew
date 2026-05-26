import React, { useCallback, useEffect, useState } from "react";
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import TrackPlayer, {
  Capability,
  State,
  usePlaybackState,
} from "react-native-track-player";
import {
  useFonts,
  Poppins_400Regular,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from "@expo-google-fonts/poppins";
import WavesBackground from "./WavesBackground";
import { COLORS } from "../utils/constants";
// Importando os utilitários de alta performance
import { scale, normalizeFont, isCompactDevice } from "../utils/layout";

const STREAM_TRACK = {
  id: "lapafm_oficial",
  url: "http://08.stmip.net:10000/;?sid=1",
  title: "Lapa FM 104.9",
  artist: "Ao Vivo",
};

const PlayerWrapper = () => {
  const playbackState = usePlaybackState();
  const [playerReady, setPlayerReady] = useState(false);

  const isPlaying = playbackState.state === State.Playing;
  const liveIndicatorColor = isPlaying ? COLORS.GREEN : COLORS.REDLIVE;

  const [fontsLoaded, fontError] = useFonts({
      Poppins_400Regular,
      Poppins_600SemiBold,
      Poppins_700Bold,
    });

  const setupTrackPlayer = useCallback(async () => {
    try {
      if (!playerReady) {
        try {
          await TrackPlayer.setupPlayer();
        } catch (error) {
          const message = String(error?.message ?? error ?? "");
          if (!message.includes("already")) {
            throw error;
          }
        }

        await TrackPlayer.updateOptions({
          capabilities: [Capability.Play, Capability.Pause, Capability.Stop],
          compactCapabilities: [Capability.Play, Capability.Pause],
        });

        const queue = await TrackPlayer.getQueue();
        if (!queue.length) {
          await TrackPlayer.add(STREAM_TRACK);
        }

        setPlayerReady(true);
      }
      return true;
    } catch (e) {
      console.error("Erro ao inicializar o player:", e);
      return false;
    }
  }, [playerReady]);

  useEffect(() => {
    setupTrackPlayer();
  }, [setupTrackPlayer]);

  const ensureTrackLoaded = async () => {
    const queue = await TrackPlayer.getQueue();
    if (!queue.length) {
      await TrackPlayer.add(STREAM_TRACK);
    }
  };

  const togglePlayback = async () => {
    if (!playerReady) {
      const initialized = await setupTrackPlayer();
      if (!initialized) return;
    }

    if (isPlaying) {
      await TrackPlayer.stop();
    } else {
      await ensureTrackLoaded();
      await TrackPlayer.play();
    }
  };

  return (
    <View style={styles.playerWrapper}>
      <WavesBackground maskHeight={scale(60)} />

      <View style={styles.playerControls} pointerEvents="box-none">
        <TouchableOpacity style={styles.playButton} onPress={togglePlayback}>
          <View style={styles.playButtonInner}>
            <Ionicons
              name={isPlaying ? "stop" : "play"}
              size={scale(isCompactDevice ? 48 : 56)}
              color={COLORS.WHITE}
              style={!isPlaying && { marginLeft: scale(6) }}
            />
          </View>
        </TouchableOpacity>

        <View style={styles.liveBadge}>
          <View
            style={[styles.liveDot, { backgroundColor: liveIndicatorColor }]}
          />
          <Text style={styles.liveText} maxFontSizeMultiplier={1.2}>
            AO VIVO
          </Text>
        </View>

        <Text style={styles.stationTitle} maxFontSizeMultiplier={1.15}>
          Lapa FM 104.9
        </Text>
        <Text style={styles.stationSubtitle} maxFontSizeMultiplier={1.2}>
          Você conectado, você informado!
        </Text>
      </View>
    </View>
  );
};

// Folha de estilos estática compilada na thread nativa (Performance Máxima)
const styles = StyleSheet.create({
  playerWrapper: {
    flex: 1,
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
  },
  playerControls: {
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  playButton: {
    width: scale(isCompactDevice ? 108 : 120),
    height: scale(isCompactDevice ? 108 : 120),
    borderRadius: scale(isCompactDevice ? 54 : 60),
    backgroundColor: "rgba(0, 119, 255, 0.15)",
    borderColor: "rgba(0, 119, 255, 0.4)",
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: scale(isCompactDevice ? 10 : 24),
  },
  playButtonInner: {
    width: scale(isCompactDevice ? 82 : 90),
    height: scale(isCompactDevice ? 82 : 90),
    borderRadius: scale(isCompactDevice ? 41 : 45),
    backgroundColor: COLORS.PRIMARY,
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    shadowColor: COLORS.PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  liveBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.CARDBG,
    paddingHorizontal: scale(12),
    paddingVertical: scale(6),
    borderRadius: scale(8),
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
    marginBottom: scale(isCompactDevice ? 8 : 16),
  },
  liveDot: {
    width: scale(8),
    height: scale(8),
    borderRadius: scale(4),
    marginRight: scale(8),
  },
  liveText: {
    color: COLORS.WHITE,
    fontFamily: "Poppins_700Bold",
    fontSize: normalizeFont(isCompactDevice ? 8 : 10),
    letterSpacing: 1,
  },
  stationTitle: {
    color: COLORS.PRIMARY,
    fontFamily: "Poppins_700Bold",
    fontSize: normalizeFont(isCompactDevice ? 16 : 24),
    marginBottom: scale(2),
  },
  stationSubtitle: {
    color: COLORS.TEXTGRAY,
    fontFamily: "Poppins_400Regular",
    fontSize: normalizeFont(isCompactDevice ? 12 : 16),
  },
});

PlayerWrapper.displayName = "PlayerWrapper";
export default PlayerWrapper;
