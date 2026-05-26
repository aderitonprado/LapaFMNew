import React from "react";
import { StyleSheet, Image, View, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS, SPACING } from "../utils/constants";
import ui from "../utils/ui";

const NowPlayingCard = () => {

  return (
    <View
      style={[
        styles.nowPlayingCard,
        {
          marginHorizontal: ui.nowCardMarginX,
          padding: ui.nowCardPad,
          marginBottom: ui.nowCardMarginBottom,
        },
      ]}
    >
      <View
        style={[
          styles.radioIconWrapper,
          {
            width: ui.nowIconWrap,
            height: ui.nowIconWrap,
            borderRadius: scale(12),
          },
        ]}
      >
        <MaterialCommunityIcons
          name="radio"
          size={ui.nowIconSize}
          color={COLORS.PRIMARY}
        />
      </View>
      <View style={styles.nowPlayingTextContent}>
        <Text
          style={[styles.nowPlayingLabel, { fontSize: ui.nowLabel }]}
          maxFontSizeMultiplier={1.2}
        >
          No Ar Agora
        </Text>
        <Text
          style={[styles.nowPlayingTitle, { fontSize: ui.nowTitle }]}
          maxFontSizeMultiplier={1.15}
        >
          Melhores Momentos
        </Text>
        <Text
          style={[styles.nowPlayingStation, { fontSize: ui.nowStation }]}
          maxFontSizeMultiplier={1.2}
        >
          Lapa FM
        </Text>
      </View>
      <Ionicons
        name="stats-chart"
        size={ui.nowIconSize}
        color={COLORS.PRIMARY}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  nowPlayingCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.CARDBG,
    marginHorizontal: SPACING.padding,
    padding: SPACING.padding,
    borderRadius: SPACING.radius,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  radioIconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "rgba(255, 138, 0, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.gap,
  },
  nowPlayingTextContent: {
    flex: 1,
  },
  nowPlayingLabel: {
    color: COLORS.PRIMARY,
    fontFamily: "Poppins_700Bold",
    fontSize: 12,
    marginBottom: 2,
  },
  nowPlayingTitle: {
    color: COLORS.WHITE,
    fontFamily: "Poppins_600SemiBold",
    fontSize: 16,
    marginBottom: 2,
  },
  nowPlayingStation: {
    color: COLORS.TEXTGRAY,
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
  },
});

NowPlayingCard.displayName = "NowPlayingCard";

export default NowPlayingCard;
