import React, { useCallback, useEffect, useState } from "react";
import { StyleSheet, Image, View, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS, SPACING } from "../utils/constants";

const ui = {
  logoHeight: verticalScale(100),
  logoTop: verticalScale(14),
  sloganTop: verticalScale(16),
  sloganFont: moderateScale(12),
  sloganLine: moderateScale(18),
};

// Constantes de cor locais para o componente não depender de escopo externo rígido
const BACKGROUND_COLORS = {
  bgTop: "#000816",
  bgBottom: "#000715",
};

const Logo = React.memo(({ maskHeight }) => {
  return (
    <>
      <View
        style={[
          styles.logoContainer,
          {
            height: ui.logoHeight,
            marginTop: ui.logoTop,
            paddingHorizontal: ui.headerPaddingX,
          },
        ]}
      >
        <Image
          source={require("../../assets/logo_nova_lapa_fm.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <View style={[styles.sloganContainer, { marginTop: ui.sloganTop }]}>
        <Text
          style={[
            styles.sloganText,
            { fontSize: ui.sloganFont, lineHeight: ui.sloganLine },
          ]}
          maxFontSizeMultiplier={1.2}
        >
          A RÁDIO QUE TOCA {"\n"}O QUE{" "}
          <Text style={styles.sloganHighlight}>VOCÊ GOSTA!</Text>
        </Text>
      </View>
    </>
  );
});

const styles = StyleSheet.create({
  logoContainer: {
    alignItems: "center",
    justifyContent: "center",
    height: 190,
    marginTop: 20,
    paddingHorizontal: SPACING.padding,
  },
  logo: {
    width: "80%",
    height: "80%",
  },
});

Logo.displayName = "Logo";

export default Logo;
