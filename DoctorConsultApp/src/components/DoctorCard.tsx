import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS, SPACING, BORDER_RADIUS } from '../styles/theme';

interface Doctor {
  id: number;
  name: string;
  specialization: string;
  rating: number;
  availableSlots?: string;
}

interface DoctorCardProps {
  doctor: Doctor;
  onSelect: (doctor: Doctor) => void;
}

export default function DoctorCard({ doctor, onSelect }: DoctorCardProps) {
  const renderStars = (rating: number) => {
    const stars: string[] = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating - fullStars >= 0.5;
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) stars.push('star');
      else if (i === fullStars && hasHalf) stars.push('star-half');
      else stars.push('star-outline');
    }
    return stars;
  };

  const initials = doctor.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  const slots = doctor.availableSlots ? doctor.availableSlots.split(',').slice(0, 3) : [];
  const hasMoreSlots = doctor.availableSlots ? doctor.availableSlots.split(',').length > 3 : false;

  return (
    <TouchableOpacity style={styles.card} onPress={() => onSelect(doctor)} activeOpacity={0.7}>
      <View style={styles.headerRow}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
        </View>
        <View style={styles.infoContainer}>
          <Text style={styles.name}>{doctor.name}</Text>
          <View style={styles.specializationRow}>
            <Ionicons name="medical" size={14} color={COLORS.primary} />
            <Text style={styles.specialization}>{doctor.specialization}</Text>
          </View>
          <View style={styles.ratingRow}>
            {renderStars(doctor.rating).map((star, index) => (
              <Ionicons key={index} name={star as any} size={16} color={COLORS.rating} />
            ))}
            <Text style={styles.ratingText}>{doctor.rating}</Text>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
      </View>

      {slots.length > 0 && (
        <View style={styles.slotsPreview}>
          <Ionicons name="time-outline" size={14} color={COLORS.textSecondary} />
          <Text style={styles.slotsText}>
          {slots.join(', ')}{hasMoreSlots ? ' ...' : ''}
          </Text>
        </View>
      )}

      <TouchableOpacity
        style={styles.bookButton}
        onPress={() => onSelect(doctor)}
        activeOpacity={0.8}
      >
        <Ionicons name="calendar" size={18} color={COLORS.white} />
        <Text style={styles.bookButtonText}>Book Appointment</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    ...SHADOWS.medium,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center' },
  avatarContainer: { marginRight: SPACING.md },
  avatar: {
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 2, borderColor: COLORS.primary,
  },
  avatarText: { fontSize: 20, fontWeight: '700', color: COLORS.primary },
  infoContainer: { flex: 1 },
  name: { fontSize: 16, fontWeight: '700', color: COLORS.text, marginBottom: 2 },
  specializationRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  specialization: { fontSize: 13, color: COLORS.primary, fontWeight: '500', marginLeft: 6 },
  ratingRow: { flexDirection: 'row', alignItems: 'center' },
  ratingText: { fontSize: 13, color: COLORS.textSecondary, marginLeft: 6, fontWeight: '500' },
  slotsPreview: {
    flexDirection: 'row', alignItems: 'center',
    marginTop: SPACING.sm, marginBottom: SPACING.sm,
    backgroundColor: COLORS.background, padding: SPACING.sm, borderRadius: 8,
  },
  slotsText: { fontSize: 12, color: COLORS.textSecondary, marginLeft: 6, flex: 1 },
  bookButton: {
    backgroundColor: COLORS.primary, borderRadius: BORDER_RADIUS.md,
    paddingVertical: 12, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', ...SHADOWS.small,
  },
  bookButtonText: { color: COLORS.white, fontSize: 15, fontWeight: '600', marginLeft: 8 },
});