import React from "react";
import { StyleSheet, Image, View, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS, SPACING } from "../utils/constants";
import ui from "../utils/ui";

const Header = () => {
  return (
    <View
      style={[
        styles.header,
        { marginTop: ui.headerTop, paddingHorizontal: ui.headerPaddingX },
      ]}
    >
      <TouchableOpacity>
        <Ionicons name="menu" size={ui.headerIcon} color={COLORS.WHITE} />
      </TouchableOpacity>
      <TouchableOpacity>
        <Ionicons
          name="notifications-outline"
          size={ui.headerIconSecondary}
          color={COLORS.WHITE}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.padding,
    marginTop: 10,
  },
});

Header.displayName = "Header";

export default Header;
