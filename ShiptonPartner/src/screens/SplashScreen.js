import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../contexts/ThemeContext';
import { useTranslation } from '../hooks/useTranslation';

const { width, height } = Dimensions.get('window');

export default function SplashScreen({ navigation }) {
  const { theme } = useTheme();
  const { t } = useTranslation();

  const styles = createStyles(theme);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('PhoneVerification');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <LinearGradient
      colors={[theme.colors.primary, theme.colors.primaryDark]}
      style={styles.container}
    >
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>S</Text>
          </View>
          <Text style={styles.brandText}>{t('brand.brandName')}</Text>
          <Text style={styles.partnerText}>{t('brand.partner')}</Text>
        </View>

        <View style={styles.taglineContainer}>
          <Text style={styles.tagline}>Your delivery partner journey starts here</Text>
        </View>
      </View>
    </LinearGradient>
  );
}

const createStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoText: {
    fontSize: 36,
    fontFamily: theme.fonts.bold,
    color: '#FFFFFF',
  },
  brandText: {
    fontSize: 32,
    fontFamily: theme.fonts.bold,
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  partnerText: {
    fontSize: 18,
    fontFamily: theme.fonts.medium,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 4,
  },
  taglineContainer: {
    paddingHorizontal: 40,
  },
  tagline: {
    fontSize: 16,
    fontFamily: theme.fonts.regular,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    lineHeight: 24,
  },
});