import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SPACING, SHADOWS, BORDER_RADIUS } from '../styles/theme';
import DetailRow from '../components/DetailRow';

interface SuccessScreenProps {
  appointment: {
    patientName: string;
    doctorName: string;
    specialization: string;
    appointmentDate: string;
    appointmentTime: string;
    id: number;
  };
  onBackHome: () => void;
}

export default function SuccessScreen({ appointment, onBackHome }: SuccessScreenProps) {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        tension: 60,
        useNativeDriver: false,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        delay: 300,
        useNativeDriver: false,
      }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Success Header */}
        <LinearGradient
          colors={[COLORS.gradientStart, COLORS.gradientEnd]}
          style={styles.headerGradient}
        >
          <Animated.View
            style={[
              styles.iconContainer,
              { transform: [{ scale: scaleAnim }] },
            ]}
          >
            <View style={styles.iconCircle}>
              <Ionicons name="checkmark-circle" size={80} color={COLORS.white} />
            </View>
          </Animated.View>
          <Text style={styles.title}>Appointment{'\n'}Booked! 🎉</Text>
          <Text style={styles.subtitle}>
            Your appointment has been confirmed successfully.
          </Text>
        </LinearGradient>

        {/* Details Card */}
        <Animated.View
          style={[
            styles.detailsCard,
            { opacity: fadeAnim },
          ]}
        >
          <Text style={styles.detailsTitle}>Appointment Details</Text>

          <View style={styles.divider} />

          <DetailRow icon="person-outline" label="Patient" value={appointment.patientName} />
          <DetailRow icon="medical" label="Doctor" value={appointment.doctorName} />
          <DetailRow icon="fitness" label="Specialization" value={appointment.specialization} />
          <DetailRow icon="calendar-outline" label="Date" value={appointment.appointmentDate} />
          <DetailRow icon="time-outline" label="Time" value={appointment.appointmentTime} />

          <View style={styles.divider} />

          {/* Booking ID */}
          <View style={styles.bookingIdContainer}>
            <Text style={styles.bookingIdLabel}>Booking ID</Text>
            <Text style={styles.bookingIdValue}>
              #{appointment.id.toString().padStart(6, '0')}
            </Text>
          </View>
        </Animated.View>

        {/* Back Home Button */}
        <Animated.View style={{ opacity: fadeAnim, paddingHorizontal: SPACING.md }}>
          <TouchableOpacity
            accessibilityLabel="Back to home"
            style={styles.homeButton}
            onPress={onBackHome}
            activeOpacity={0.8}
          >
            <Ionicons name="home-outline" size={22} color={COLORS.white} />
            <Text style={styles.homeButtonText}>Back to Home</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerGradient: {
    alignItems: 'center',
    paddingTop: SPACING.xxl,
    paddingBottom: SPACING.xl,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  iconContainer: {
    marginBottom: SPACING.lg,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.white,
    textAlign: 'center',
    lineHeight: 34,
  },
  subtitle: {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.85)',
    textAlign: 'center',
    marginTop: SPACING.sm,
    paddingHorizontal: SPACING.xl,
  },
  detailsCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.xl,
    marginHorizontal: SPACING.md,
    marginTop: -20,
    padding: SPACING.lg,
    ...SHADOWS.medium,
  },
  detailsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  detailLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginLeft: 10,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    maxWidth: '50%',
    textAlign: 'right',
  },
  bookingIdContainer: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
  },
  bookingIdLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  bookingIdValue: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: 4,
  },
  homeButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.lg,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.lg,
    marginBottom: SPACING.xxl,
    ...SHADOWS.medium,
  },
  homeButtonText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '600',
    marginLeft: 8,
  },
});
