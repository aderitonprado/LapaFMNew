import React from 'react';
import { Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';

const COLORS = {
  bgTop: '#000715',
  bgMid: '#010B1C',
  bgBottom: '#000715',
  cardBg: 'rgba(4, 16, 38, 0.85)',
  border: 'rgba(43, 111, 255, 0.3)',
  textPrimary: '#F3F6FF',
  textSecondary: '#9FB3D9',
  accent: '#FF9E00',
  cyan: '#00AFFF',
  green: '#34C759',
};

export default function ContatoScreen({ embedded = false, onBack }) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { height } = useWindowDimensions();
  const isCompact = width < 370;

  const ui = {
    headerHeight: width < 350 ? verticalScale(40) : verticalScale(42),
    headerTitle: moderateScale(22),
    contentPaddingX: scale(12),
    contentGap: verticalScale(14),
    bottomWaveHeight: verticalScale(180),
    heroMinHeight: height * 0.23,
    heroPad: scale(12),
    heroTitle: moderateScale(18),
    heroKicker: moderateScale(10),
    heroSubtitle: moderateScale(10),
    heroTextWidth: isCompact ? '58%' : '60%',
    mascotWidth: isCompact ? scale(130) : scale(205),
    mascotHeight: height * 0.20,
    mascotBottom: isCompact ? verticalScale(-6) : verticalScale(-15),
    iconBadge: scale(45),
    iconSize: moderateScale(30),
    contactTitle: moderateScale(12),
    contactValue: moderateScale(isCompact ? 14 : 16),
    contactHint: moderateScale(12),
    developerTitle: moderateScale(12),
    developerName: moderateScale(isCompact ? 14 : 18),
    developerContact: moderateScale(isCompact ? 12 : 14),
    developerButtonText: moderateScale(10),
  };

  const handleStationWhatsapp = async () => {
    await Linking.openURL('https://wa.me/5575999999999');
  };

  const handleEmail = async () => {
    await Linking.openURL('mailto:contato@radio.com.br');
  };

  const handleDeveloperContact = async () => {
    await Linking.openURL('https://wa.me/5575999999999');
  };

  const content = (
    <>
      <View style={[styles.header, { height: ui.headerHeight }]}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.headerAction}
          onPress={onBack}
        >
          <Ionicons name="chevron-back" size={moderateScale(20)} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { fontSize: ui.headerTitle }]} maxFontSizeMultiplier={1.2}>
          Contato
        </Text>
        <View style={styles.headerAction} />
      </View>

      <View style={styles.bodyContainer}>
        <Image
          source={require('../../assets/ondas-sonoras.png')}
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
          <View style={[styles.heroCard, { minHeight: ui.heroMinHeight, padding: ui.heroPad }]}>
            <View style={[styles.heroTextBlock, { width: ui.heroTextWidth }]}>
              <Text style={[styles.heroKicker, { fontSize: ui.heroKicker }]} maxFontSizeMultiplier={1.2}>
                FALE COM A
              </Text>
              <Text style={[styles.heroTitle, { fontSize: ui.heroTitle, lineHeight: moderateScale(24) }]} maxFontSizeMultiplier={1.15}>
                LAPA FM 104.9
              </Text>
              <Text style={[styles.heroSubtitle, { fontSize: ui.heroSubtitle }]} maxFontSizeMultiplier={1.2}>
                Estamos prontos para te atender!
              </Text>
            </View>
            <Image
              source={require('../../assets/mascote-2.png')}
              style={[
                styles.heroMascot,
                {
                  width: ui.mascotWidth,
                  height: ui.mascotHeight,
                  bottom: ui.mascotBottom,
                },
              ]}
              resizeMode="contain"
            />
          </View>

        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.contactCard}
          onPress={handleStationWhatsapp}
        >
          <View style={[styles.iconBadge, styles.whatsBadge, { width: ui.iconBadge, height: ui.iconBadge, borderRadius: ui.iconBadge / 2 }]}>
            <Ionicons name="logo-whatsapp" size={ui.iconSize} color="#FFFFFF" />
          </View>
          <View style={styles.contactTextBlock}>
            <Text style={[styles.contactLabel, styles.whatsText, { fontSize: ui.contactTitle }]} maxFontSizeMultiplier={1.2}>
              WhatsApp
            </Text>
            <Text style={[styles.contactValue, { fontSize: ui.contactValue, lineHeight: moderateScale(26) }]} maxFontSizeMultiplier={1.15}>
              (75) 98337-2330
            </Text>
            <Text style={[styles.contactHint, { fontSize: ui.contactHint }]} maxFontSizeMultiplier={1.2}>
              Fale conosco pelo WhatsApp
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.contactCard}
          onPress={handleEmail}
        >
          <View style={[styles.iconBadge, styles.mailBadge, { width: ui.iconBadge, height: ui.iconBadge, borderRadius: ui.iconBadge / 2 }]}>
            <MaterialCommunityIcons name="email-outline" size={ui.iconSize} color="#FFFFFF" />
          </View>
          <View style={styles.contactTextBlock}>
            <Text style={[styles.contactLabel, styles.mailText, { fontSize: ui.contactTitle }]} maxFontSizeMultiplier={1.2}>
              E-mail
            </Text>
            <Text
              style={[styles.contactValue, { fontSize: ui.contactValue, lineHeight: moderateScale(26) }]}
              maxFontSizeMultiplier={1.1}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              contato@lapafm.com.br
            </Text>
            <Text style={[styles.contactHint, { fontSize: ui.contactHint }]} maxFontSizeMultiplier={1.2}>
              Envie sua mensagem
            </Text>
          </View>
        </TouchableOpacity>

        <View style={styles.developerCard}>
          <View style={[styles.iconBadge, styles.mailBadge, { width: ui.iconBadge, height: ui.iconBadge, borderRadius: ui.iconBadge / 2 }]}>
            <MaterialCommunityIcons name="email-outline" size={ui.iconSize} color="#FFFFFF" />
          </View>
          <View style={styles.developerTextBlock}>
            <Text style={[styles.developerTitle, { fontSize: ui.developerTitle }]} maxFontSizeMultiplier={1.2}>
              App Desenvolvido por
            </Text>
            <View style={styles.developerRow}>
              <View style={styles.developerMeta}>
                <Text style={[styles.developerName, { fontSize: ui.developerName }]} maxFontSizeMultiplier={1.15}>
                  Adériton Prado Apps
                </Text>
                <Text style={[styles.developerContact, { fontSize: ui.developerContact }]} maxFontSizeMultiplier={1.2}>
                  aderitonpsantana@gmail.com
                </Text>
                <Text style={[styles.developerContact, { fontSize: ui.developerContact }]} maxFontSizeMultiplier={1.2}>
                  75 99845-1639
                </Text>
              </View>
            </View>
            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.developerButton}
              onPress={handleDeveloperContact}
            >
              <Ionicons name="logo-whatsapp" size={moderateScale(18)} color="#FFFFFF" />
              <Text style={[styles.developerButtonText, { fontSize: ui.developerButtonText }]} maxFontSizeMultiplier={1.1}>
                Falar com o desenvolvedor
              </Text>
            </TouchableOpacity>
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
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },
  headerAction: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    color: COLORS.textPrimary,
    fontSize: 22,
    fontWeight: '700',
  },
  content: {
    gap: 20,
  },
  bodyContainer: {
    flex: 1,
    position: 'relative',
  },
  bottomWaveBg: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.2,
    zIndex: 0,
    height: 200,
    width: '100%',
  },
  heroCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 10,
    paddingHorizontal: 10,
    position: 'relative',
    justifyContent: 'center',
    overflow: 'visible',
  },
  heroTextBlock: {
    width: '60%',
    gap: 2,
  },
  heroKicker: {
    color: COLORS.cyan,
    fontSize: 16,
    fontWeight: '800',
  },
  heroTitle: {
    color: COLORS.accent,
    fontSize: 24,
    lineHeight: 24,
    fontWeight: '900',
  },
  heroSubtitle: {
    color: COLORS.textPrimary,
    fontSize: 14,
    opacity: 0.92,
  },
  heroMascot: {
    position: 'absolute',
    right: 0,
    bottom: -15,
    width: 205,
    height: 208,
  },
  contactCard: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.cardBg,
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBadge: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
  },
  whatsBadge: {
    backgroundColor: '#1FA94D',
  },
  mailBadge: {
    backgroundColor: '#F18A00',
  },
  contactTextBlock: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 2,
  },
  whatsText: {
    color: COLORS.green,
  },
  mailText: {
    color: COLORS.accent,
  },
  contactValue: {
    color: COLORS.textPrimary,
    fontSize: 18,
    lineHeight: 30,
    fontWeight: '700',
  },
  contactHint: {
    color: COLORS.textSecondary,
    fontSize: 15,
    marginTop: 1,
  },
  developerCard: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.cardBg,
    padding: 14,
    gap: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  developerTextBlock: {
    flex: 1,
    gap: 6,
  },
  developerTitle: {
    color: COLORS.accent,
    fontSize: 16,
    fontWeight: '800',
  },
  developerRow: {
    gap: 12,
  },
  developerMeta: {
    gap: 4,
  },
  developerName: {
    color: COLORS.textPrimary,
    fontSize: 22,
    fontWeight: '700',
  },
  developerContact: {
    color: COLORS.textSecondary,
    fontSize: 15,
  },
  developerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 8,
    backgroundColor: '#1FA94D',
  },
  developerButtonText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
});
