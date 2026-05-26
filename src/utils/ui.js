import React from "react";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
const isCompact = verticalScale(370) < 700;

const ui = {
  headerIcon: moderateScale(isCompact ? 20 : 32),
  headerIconSecondary: moderateScale(isCompact ? 20 : 32),
  headerTop: verticalScale(10),
  headerPaddingX: scale(20),
  logoHeight: verticalScale(isCompact ? 100 : 190),
  logoTop: verticalScale(isCompact ? 14 : 20),
  sloganTop: verticalScale(16),
  sloganFont: moderateScale(12),
  sloganLine: moderateScale(18),
  playerMarginY: verticalScale(20),
  maskHeight: verticalScale(60),
  playOuter: scale(isCompact ? 108 : 120),
  playInner: scale(isCompact ? 82 : 90),
  playIcon: moderateScale(isCompact ? 48 : 56),
  playBottom: moderateScale(isCompact ? 10 : 24),
  livePadX: scale(12),
  livePadY: verticalScale(6),
  liveDot: scale(8),
  liveDotMarginBottom: moderateScale(isCompact ? 8 : 16),
  liveText: moderateScale(isCompact ? 8 : 10),
  stationTitle: moderateScale(isCompact ? 16 : 24),
  stationSubtitle: moderateScale(isCompact ? 12 : 16),
  nowCardPad: moderateScale(isCompact ? 15 : 20),
  nowCardMarginX: moderateScale(isCompact ? 15 : 20),
  nowCardMarginBottom: verticalScale(20),
  nowIconWrap: scale(48),
  nowIconSize: moderateScale(32),
  nowLabel: moderateScale(12),
  nowTitle: moderateScale(12),
  nowStation: moderateScale(12),
  bottomMinHeight: verticalScale(70),
  bottomPadTop: verticalScale(10),
  navIcon: moderateScale(24),
  navText: moderateScale(10),
  navTextTop: verticalScale(4),
};

export default ui;
