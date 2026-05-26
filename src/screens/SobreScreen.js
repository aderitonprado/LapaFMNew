import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const COLORS = {
  bgTop: "#000715",
  bgMid: "#010B1C",
  bgBottom: "#000715",
  cardBg: "rgba(4, 16, 38, 0.60)",
  border: "rgba(43, 111, 255, 0.3)",
  textPrimary: "#F3F6FF",
  textSecondary: "#9FB3D9",
  accent: "#FF9E00",
  cyan: "#00AFFF",
  green: "#34C759",
};

export default function SobreScreen({ embedded = false, onBack }) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const isCompact = width < 370;

  const ui = {
    headerHeight: verticalScale(46),
    headerTitle: moderateScale(22),
    contentPaddingX: scale(12),
    contentGap: verticalScale(12),
    bottomWaveHeight: verticalScale(200),
    heroPadding: scale(14),
    heroTopMinHeight: verticalScale(isCompact ? 88 : 100),
    logoHeight: verticalScale(isCompact ? 84 : 100),
    mascotWidth: scale(isCompact ? 118 : 140),
    mascotHeight: verticalScale(isCompact ? 160 : 190),
    mascotBottom: verticalScale(isCompact ? -24 : -35),
    nowPlayingGap: scale(10),
    playBadge: scale(42),
    playIconSize: moderateScale(18),
    nowPlayingLabel: moderateScale(13),
    nowPlayingTitle: moderateScale(isCompact ? 20 : 24),
    sectionTitle: moderateScale(14),
    paragraph: moderateScale(12),
    paragraphLineHeight: moderateScale(14),
    infoIconSize: moderateScale(28),
    metaLabel: moderateScale(10),
    metaValue: moderateScale(12),
  };

  const content = (
    <>
      <View style={[styles.header, { height: ui.headerHeight }]}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.headerAction}
          onPress={onBack}
        >
          <Ionicons
            name="chevron-back"
            size={moderateScale(20)}
            color={COLORS.textPrimary}
          />
        </TouchableOpacity>
        <Text
          style={[styles.headerTitle, { fontSize: ui.headerTitle }]}
          maxFontSizeMultiplier={1.2}
        >
          Sobre
        </Text>
        <View style={styles.headerAction} />
      </View>

      <View style={styles.bodyContainer}>
        <Image
          source={require("../../assets/ondas-sonoras.png")}
          style={[styles.bottomWaveBg, { height: ui.bottomWaveHeight }]}
          resizeMode="cover"
        />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.content,
            {
              paddingHorizontal: ui.contentPaddingX,
              gap: ui.contentGap,
              paddingBottom: (embedded ? 20 : 20 + insets.bottom) + 110,
            },
          ]}
        >
          <View style={[styles.heroCard, { padding: ui.heroPadding }]}>
            <View style={[styles.heroTopRow, { minHeight: ui.heroTopMinHeight }]}>
              <Image
                source={require("../../assets/logo_nova_lapa_fm.png")}
                style={[styles.logo, { height: ui.logoHeight }]}
                resizeMode="contain"
              />
            </View>
            <View style={[styles.mascotWrap, { bottom: ui.mascotBottom }]}>
              <Image
                source={require("../../assets/mascote-1.png")}
                style={[
                  styles.mascotImage,
                  { width: ui.mascotWidth, height: ui.mascotHeight },
                ]}
                resizeMode="contain"
              />
            </View>

            <View style={[styles.nowPlayingInline, { gap: ui.nowPlayingGap }]}>
              <View
                style={[
                  styles.playBadge,
                  {
                    width: ui.playBadge,
                    height: ui.playBadge,
                    borderRadius: ui.playBadge / 2,
                  },
                ]}
              >
                <Ionicons
                  name="play"
                  size={ui.playIconSize}
                  color={COLORS.green}
                />
              </View>
              <View>
                <Text
                  style={[styles.nowPlayingLabel, { fontSize: ui.nowPlayingLabel }]}
                  maxFontSizeMultiplier={1.2}
                >
                  Ouça Agora
                </Text>
                <Text
                  style={[styles.nowPlayingTitle, { fontSize: ui.nowPlayingTitle }]}
                  maxFontSizeMultiplier={1.15}
                >
                  Lapa FM 104.9
                </Text>
              </View>
            </View>
          </View>

        <View style={styles.infoCard}>
          <Text
            style={[styles.sectionTitle, { fontSize: ui.sectionTitle }]}
            maxFontSizeMultiplier={1.2}
          >
            Nossa História
          </Text>
          <Text
            style={[
              styles.paragraph,
              { fontSize: ui.paragraph, lineHeight: ui.paragraphLineHeight },
            ]}
            maxFontSizeMultiplier={1.2}
          >
            A Lapa FM, começou no sonho da querida e saudosa irmã Felicina
            Ferrari, que sonhou em trazer para Amélia Rodrigues, uma emissora de
            TV em 2002, mais Deus desejou a Lapa FM, que tem como objetivo, uma
            programação voltada para a família. 
            {'\n\n'}
            Sua programação é toda toda
            voltada para os valores da família, dos valores éticos e morais.
            Hoje vivemos do apoio de cerca de 200 sócios benfeitores, alguns
            poucos amigos que anunciam seus empreendimentos na nossa grade, o
            apoio de amigos italianos, do grupo que denominamos amigos da
            Limpeza e dos Cofrinhos. 
            {'\n\n'}
            Somos uma rádio Comunitária, mais não
            devemos nada a ninguém, quando se fala em qualidade e honestidade.
            {'\n\n'}
            Lapa FM, 104,9, essa voz não pode calar.
          </Text>

          <View style={styles.twoColRow}>
            <View style={styles.twoColItem}>
              <MaterialCommunityIcons
                name="radio"
                size={ui.infoIconSize}
                color={COLORS.cyan}
              />
              <View style={styles.twoColTextBox}>
                <Text
                  style={[styles.metaLabel, { fontSize: ui.metaLabel }]}
                  maxFontSizeMultiplier={1.2}
                >
                  Frequência
                </Text>
                <Text
                  style={[styles.metaValue, { fontSize: ui.metaValue }]}
                  maxFontSizeMultiplier={1.2}
                >
                  104.9 FM
                </Text>
              </View>
            </View>
            <View style={styles.twoColItem}>
              <Ionicons
                name="person-circle-outline"
                size={ui.infoIconSize}
                color={COLORS.cyan}
              />
              <View style={styles.twoColTextBox}>
                <Text
                  style={[styles.metaLabel, { fontSize: ui.metaLabel }]}
                  maxFontSizeMultiplier={1.2}
                >
                  Diretor
                </Text>
                <Text
                  style={[styles.metaValue, { fontSize: ui.metaValue }]}
                  maxFontSizeMultiplier={1.2}
                >
                  Ricardo Matos
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text
            style={[styles.sectionTitle, { fontSize: ui.sectionTitle }]}
            maxFontSizeMultiplier={1.2}
          >
            Sobre o App
          </Text>
          <View style={styles.twoColRow}>
            <View style={styles.twoColItem}>
              <Feather name="smartphone" size={ui.infoIconSize} color={COLORS.cyan} />
              <View style={styles.twoColTextBox}>
                <Text
                  style={[styles.metaLabel, { fontSize: ui.metaLabel }]}
                  maxFontSizeMultiplier={1.2}
                >
                  Versão
                </Text>
                <Text
                  style={[styles.metaValue, { fontSize: ui.metaValue }]}
                  maxFontSizeMultiplier={1.2}
                >
                  2.0.0
                </Text>
              </View>
            </View>
            <View style={styles.twoColItem}>
              <Ionicons
                name="phone-portrait-outline"
                size={ui.infoIconSize}
                color={COLORS.cyan}
              />
              <View style={styles.twoColTextBox}>
                <Text
                  style={[styles.metaLabel, { fontSize: ui.metaLabel }]}
                  maxFontSizeMultiplier={1.2}
                >
                  Plataforma
                </Text>
                <Text
                  style={[styles.metaValue, { fontSize: ui.metaValue }]}
                  maxFontSizeMultiplier={1.2}
                >
                  Android
                </Text>
              </View>
            </View>
          </View>
        </View>

        </ScrollView>
      </View>
    </>
  );

  if (embedded) {
    return <View style={styles.embeddedContainer}>{content}</View>;
  }

  return (
    <LinearGradient
      colors={[COLORS.bgTop, COLORS.bgMid, COLORS.bgBottom]}
      locations={[0, 0.5, 1]}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
        {content}
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  embeddedContainer: {
    flex: 1,
  },
  header: {
    height: 46,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
  },
  headerAction: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    color: COLORS.textPrimary,
    fontSize: 22,
    fontWeight: "700",
  },
  content: {
    gap: 12,
  },
  bodyContainer: {
    flex: 1,
    position: "relative",
  },
  bottomWaveBg: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.2,
    zIndex: 0,
    height: 200,
    width: "100%",
  },
  heroCard: {
    position: "relative",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.cardBg,
    padding: 14,
    overflow: "visible",
  },
  heroTopRow: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 100,
  },
  logo: {
    width: "56%",
    height: 100,
  },
  mascotWrap: {
    position: "absolute",
    right: -2,
    bottom: -35,
    alignItems: "flex-end",
    zIndex: 3,
  },
  mascotImage: {
    width: 140,
    height: 190,
  },
  nowPlayingInline: {
    marginTop: 2,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    width: "58%",
  },
  playBadge: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 2,
    borderColor: COLORS.green,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(52, 199, 89, 0.08)",
  },
  nowPlayingLabel: {
    color: COLORS.cyan,
    fontSize: 13,
    fontWeight: "500",
  },
  nowPlayingTitle: {
    color: COLORS.accent,
    fontSize: 24,
    fontWeight: "800",
  },
  infoCard: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.cardBg,
    padding: 14,
    gap: 10,
  },
  sectionTitle: {
    color: COLORS.cyan,
    fontSize: 18,
    fontWeight: "800",
  },
  paragraph: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 20,
    textAlign: "justify",
  },
  twoColRow: {
    flexDirection: "row",
    gap: 10,
  },
  twoColItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderRadius: 12,
    padding: 10,
    backgroundColor: "rgba(0, 0, 0, 0.25)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.05)",
  },
  twoColTextBox: {
    flex: 1,
  },
  metaLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginBottom: 0,
  },
  metaValue: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: "700",
  },
});
