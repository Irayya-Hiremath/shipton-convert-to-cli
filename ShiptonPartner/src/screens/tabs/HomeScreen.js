import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { useTranslation } from '../../hooks/useTranslation';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function HomeScreen() {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const [isOnline, setIsOnline] = React.useState(true);
  
  const styles = createStyles(theme);

  const todayStats = [
    { icon: 'local-shipping', value: '12', label: 'Deliveries', color: theme.colors.primary },
    { icon: 'attach-money', value: '₹850', label: 'Earnings', color: theme.colors.success },
    { icon: 'star', value: '4.8', label: 'Rating', color: theme.colors.warning },
    { icon: 'schedule', value: '8h', label: 'Online', color: theme.colors.error },
  ];

  const recentOrders = [
    {
      id: 'ORD001234',
      pickup: 'MG Road, Bangalore',
      dropoff: 'Electronic City, Bangalore',
      amount: '120',
      time: '2 hours ago',
      status: 'completed'
    },
    {
      id: 'ORD001233',
      pickup: 'Koramangala, Bangalore',
      dropoff: 'Whitefield, Bangalore',
      amount: '180',
      time: 'Started 1 hour ago',
      status: 'in_progress'
    },
  ];

  const handleToggleOnline = () => {
    Alert.alert(
      isOnline ? 'Go Offline' : 'Go Online',
      isOnline 
        ? 'You will stop receiving new delivery requests. Are you sure?' 
        : 'You will start receiving delivery requests in your area.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: isOnline ? 'Go Offline' : 'Go Online', 
          onPress: () => setIsOnline(!isOnline)
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <LinearGradient
            colors={[theme.colors.primary, theme.colors.primaryDark]}
            style={styles.headerGradient}
          >
            <View style={styles.headerContent}>
              <View style={styles.userInfo}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>S</Text>
                </View>
                <View>
                  <Text style={styles.welcomeText}>Welcome back!</Text>
                  <Text style={styles.userName}>{t('brand.brandName')} {t('brand.partner')}</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.notificationButton}>
                <Icon name="notifications" size={24} color={theme.colors.white} />
                <View style={styles.notificationBadge} />
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>

        {/* Status Card */}
        <View style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <View style={styles.statusLeft}>
              <View style={[styles.statusIndicator, { backgroundColor: isOnline ? theme.colors.success : theme.colors.error }]} />
              <Text style={styles.statusText}>{isOnline ? 'Online' : 'Offline'}</Text>
            </View>
            <TouchableOpacity
              style={[styles.toggleButton, { borderColor: isOnline ? theme.colors.error : theme.colors.success }]}
              onPress={handleToggleOnline}
            >
              <Text style={[styles.toggleText, { color: isOnline ? theme.colors.error : theme.colors.success }]}>
                {isOnline ? 'Go Offline' : 'Go Online'}
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.locationContainer}>
            <Icon name="place" size={16} color={theme.colors.textSecondary} />
            <Text style={styles.locationText}>Bangalore, Karnataka</Text>
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <Text style={styles.sectionTitle}>Today's Summary</Text>
          <View style={styles.statsGrid}>
            {todayStats.map((stat, index) => (
              <View key={stat.label} style={styles.statCard}>
                <Icon name={stat.icon} size={24} color={stat.color} />
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Recent Orders */}
        <View style={styles.ordersContainer}>
          <Text style={styles.sectionTitle}>Recent Orders</Text>
          {recentOrders.map((order) => (
            <View key={order.id} style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <Text style={styles.orderId}>#{order.id}</Text>
                <View style={[styles.status, { backgroundColor: `${theme.colors.success}20` }]}>
                  <Text style={[styles.statusText, { color: theme.colors.success }]}>
                    {order.status === 'completed' ? 'Completed' : 'In Progress'}
                  </Text>
                </View>
              </View>
              
              <View style={styles.route}>
                <View style={styles.routePoint}>
                  <View style={[styles.routeDot, { backgroundColor: theme.colors.primary }]} />
                  <Text style={styles.routeText}>{order.pickup}</Text>
                </View>
                <View style={styles.routeLine} />
                <View style={styles.routePoint}>
                  <View style={[styles.routeDot, { backgroundColor: theme.colors.success }]} />
                  <Text style={styles.routeText}>{order.dropoff}</Text>
                </View>
              </View>

              <View style={styles.orderFooter}>
                <View style={styles.amount}>
                  <Icon name="attach-money" size={16} color={theme.colors.success} />
                  <Text style={styles.amountText}>₹{order.amount}</Text>
                </View>
                <View style={styles.time}>
                  <Icon name="schedule" size={16} color={theme.colors.textSecondary} />
                  <Text style={styles.timeText}>{order.time}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    marginBottom: 20,
  },
  headerGradient: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 20,
    fontFamily: theme.fonts.bold,
    color: theme.colors.white,
  },
  welcomeText: {
    fontSize: 14,
    fontFamily: theme.fonts.regular,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  userName: {
    fontSize: 18,
    fontFamily: theme.fonts.semiBold,
    color: theme.colors.white,
  },
  notificationButton: {
    position: 'relative',
    padding: 8,
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.error,
  },
  statusCard: {
    backgroundColor: theme.colors.surface,
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusText: {
    fontSize: 16,
    fontFamily: theme.fonts.semiBold,
    color: theme.colors.text,
  },
  toggleButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  toggleText: {
    fontSize: 12,
    fontFamily: theme.fonts.medium,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 14,
    fontFamily: theme.fonts.regular,
    color: theme.colors.textSecondary,
    marginLeft: 4,
  },
  statsContainer: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: theme.fonts.semiBold,
    color: theme.colors.text,
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: theme.colors.surface,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 24,
    fontFamily: theme.fonts.bold,
    color: theme.colors.text,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: theme.fonts.regular,
    color: theme.colors.textSecondary,
    marginTop: 4,
  },
  ordersContainer: {
    marginHorizontal: 20,
  },
  orderCard: {
    backgroundColor: theme.colors.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  orderId: {
    fontSize: 16,
    fontFamily: theme.fonts.semiBold,
    color: theme.colors.text,
  },
  status: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  route: {
    marginBottom: 12,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  routeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  routeText: {
    fontSize: 14,
    fontFamily: theme.fonts.regular,
    color: theme.colors.text,
    flex: 1,
  },
  routeLine: {
    width: 1,
    height: 20,
    backgroundColor: theme.colors.border,
    marginLeft: 4,
    marginBottom: 8,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  amount: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  amountText: {
    fontSize: 16,
    fontFamily: theme.fonts.bold,
    color: theme.colors.success,
    marginLeft: 4,
  },
  time: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 12,
    fontFamily: theme.fonts.regular,
    color: theme.colors.textSecondary,
    marginLeft: 4,
  },
});