import React from "react";
import { StyleSheet, Image, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../utils/constants";

const WavesBackground = React.memo(({ maskHeight }) => {
  return (
    <View style={styles.wavesContainer} pointerEvents="none">
      <Image
        source={require("../../assets/ondas-sonoras.png")}
        style={styles.wavesImage}
        resizeMode="cover"
      />
      
      <LinearGradient
        colors={[COLORS.BGTOP, "rgba(0,8,22,0)"]}
        style={[styles.maskTop, { height: maskHeight }]}
      />
      <LinearGradient
        colors={["rgba(0,7,21,0)", COLORS.BGBOTTOM]}
        style={[styles.maskBottom, { height: maskHeight }]}
      />
      <LinearGradient
        colors={[COLORS.BGTOP, "rgba(0,8,22,0)", "rgba(0,8,22,0)", COLORS.BGTOP]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.maskSides}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  wavesContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  wavesImage: {
    width: "100%",
    height: "100%",
    opacity: 0.3,
  },
  maskTop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
  },
  maskBottom: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  maskSides: {
    ...StyleSheet.absoluteFillObject,
  },
});

WavesBackground.displayName = "WavesBackground";

export default WavesBackground;