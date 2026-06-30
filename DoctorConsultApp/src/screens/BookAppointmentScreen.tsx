import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  SafeAreaView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS, SPACING, BORDER_RADIUS } from '../styles/theme';
import { bookAppointment, Doctor } from '../services/database';

interface BookAppointmentScreenProps {
  doctor: Doctor;
  onBack: () => void;
  onSuccess: (appointment: any) => void;
}

const formatDate = (date: Date) => {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getTodayString = () => formatDate(new Date());

export default function BookAppointmentScreen({
  doctor,
  onBack,
  onSuccess,
}: BookAppointmentScreenProps) {
  const [patientName, setPatientName] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const slots = doctor.availableSlots ? doctor.availableSlots.split(',').map((s) => s.trim()) : [];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!patientName.trim()) {
      newErrors.name = 'Patient name is required';
    } else if (patientName.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    if (!selectedDate) {
      newErrors.date = 'Please select a date';
    } else {
      const dateObj = new Date(selectedDate);
      const today = new Date(getTodayString());
      today.setHours(0, 0, 0, 0);
      dateObj.setHours(0, 0, 0, 0);
      if (isNaN(dateObj.getTime())) {
        newErrors.date = 'Invalid date';
      } else if (dateObj < today) {
        newErrors.date = 'Date cannot be in the past';
      }
    }
    if (!selectedTime) {
      newErrors.time = 'Please select a time slot';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBook = async () => {
    if (!validateForm()) return;
    setLoading(true);
    try {
      const appointment = await bookAppointment({
        patientName: patientName.trim(),
        doctorId: doctor.id,
        date: selectedDate,
        time: selectedTime,
      });
      onSuccess(appointment);
    } catch (error: any) {
      Alert.alert('Booking Failed', error.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const initials = doctor.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity accessibilityLabel="Go back" onPress={onBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Book Appointment</Text>
        <View style={styles.backButton} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="always"
      >
        {/* Doctor Info Card */}
        <View style={styles.doctorInfoCard}>
          <View style={styles.doctorAvatar}>
            <Text style={styles.doctorAvatarText}>{initials}</Text>
          </View>
          <View style={styles.doctorInfo}>
            <Text style={styles.doctorName}>{doctor.name}</Text>
            <Text style={styles.doctorSpec}>{doctor.specialization}</Text>
          </View>
        </View>

        {/* Form Card */}
        <View style={styles.formCard}>
          {/* Patient Name */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Patient Name</Text>
            <View style={[styles.inputContainer, errors.name && styles.inputError]}>
              <Ionicons name="person-outline" size={20} color={COLORS.textSecondary} />
              <TextInput
                style={styles.input}
                placeholder="Enter patient's full name"
                placeholderTextColor={COLORS.textLight}
                value={patientName}
                onChangeText={(text) => {
                  setPatientName(text);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                }}
                autoCapitalize="words"
              />
            </View>
            {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
          </View>

          {/* Date */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Appointment Date</Text>
            <View style={[styles.inputContainer, errors.date && styles.inputError]}>
              <Ionicons name="calendar-outline" size={20} color={COLORS.textSecondary} />
              {Platform.OS === 'web' ? (
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => {
                    setSelectedDate(e.target.value);
                    if (errors.date) setErrors((prev) => ({ ...prev, date: '' }));
                  }}
                  min={getTodayString()}
                  style={{
                    flex: 1, fontSize: 15, color: COLORS.text, marginLeft: 10,
                    border: 'none', outline: 'none', background: 'transparent',
                    fontFamily: 'inherit', padding: '4px 0', cursor: 'pointer',
                  }}
                />
              ) : (
                <TextInput
                  style={styles.input}
                  placeholder="YYYY-MM-DD"
                  placeholderTextColor={COLORS.textLight}
                  value={selectedDate}
                  onChangeText={(text) => {
                    setSelectedDate(text);
                    if (errors.date) setErrors((prev) => ({ ...prev, date: '' }));
                  }}
                  keyboardType="numbers-and-punctuation"
                  maxLength={10}
                />
              )}
            </View>
            {errors.date ? (
              <Text style={styles.errorText}>{errors.date}</Text>
            ) : (
              <Text style={styles.hintText}>Select a date for your appointment</Text>
            )}
          </View>

          {/* Time Slots */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Time Slot</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Time Slot</Text>
              <View style={styles.timeSlotsContainer}>
                {slots.map((slot, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.timeSlot,
                      selectedTime === slot && styles.timeSlotActive,
                      index > 0 && { marginLeft: 8 },
                      index > 0 && (index + 1) % 3 !== 0 && { marginTop: 4 },
                    ]}
                    onPress={() => {
                      setSelectedTime(slot);
                      if (errors.time) setErrors((prev) => ({ ...prev, time: '' }));
                    }}
                    activeOpacity={0.7}
                  >
                    <Ionicons
                      name="time-outline"
                      size={16}
                      color={selectedTime === slot ? COLORS.white : COLORS.primary}
                    />
                    <Text
                      style={[
                        styles.timeSlotText,
                        selectedTime === slot && styles.timeSlotTextActive,
                      ]}
                    >
                      {slot}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              {errors.time && <Text style={styles.errorText}>{errors.time}</Text>}
            </View>

            {errors.time && <Text style={styles.errorText}>{errors.time}</Text>}
          </View>

          {/* Book Button */}
          <TouchableOpacity
            style={[styles.bookButton, loading && styles.bookButtonDisabled]}
            onPress={handleBook}
            disabled={loading}
            activeOpacity={0.8}
          >
            {loading ? (
              <ActivityIndicator size="small" color={COLORS.white} />
            ) : (
              <>
                <Ionicons name="checkmark-circle" size={22} color={COLORS.white} />
                <Text style={styles.bookButtonText}>Confirm Booking</Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { paddingBottom: 40 },
  header: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  backButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: COLORS.white },
  doctorInfoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    marginHorizontal: SPACING.md,
    marginTop: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    ...SHADOWS.small,
  },
  doctorAvatar: {
    width: 50, height: 50, borderRadius: 25,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center', alignItems: 'center',
    marginRight: SPACING.md,
  },
  doctorAvatarText: { fontSize: 18, fontWeight: '700', color: COLORS.primary },
  doctorInfo: { flex: 1 },
  doctorName: { fontSize: 16, fontWeight: '600', color: COLORS.text },
  doctorSpec: { fontSize: 13, color: COLORS.primary, marginTop: 2 },
  formCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.xl,
    marginHorizontal: SPACING.md,
    marginTop: SPACING.md,
    padding: SPACING.lg,
    ...SHADOWS.medium,
  },
  inputGroup: { marginBottom: SPACING.lg },
  label: { fontSize: 14, fontWeight: '600', color: COLORS.text, marginBottom: 8 },
  inputContainer: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.background, borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md, paddingVertical: 12,
    borderWidth: 1.5, borderColor: COLORS.border,
  },
  input: { flex: 1, fontSize: 15, color: COLORS.text, marginLeft: 10 },
  inputError: { borderColor: COLORS.error },
  errorText: { fontSize: 12, color: COLORS.error, marginTop: 4, marginLeft: 4 },
  hintText: { fontSize: 12, color: COLORS.textLight, marginTop: 4, marginLeft: 4 },
  timeSlotsContainer: { flexDirection: 'row', flexWrap: 'wrap' },
  timeSlot: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 14, paddingVertical: 10,
    borderRadius: 10, backgroundColor: COLORS.background,
    borderWidth: 1.5, borderColor: COLORS.border,
  },
  timeSlotActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  timeSlotText: { fontSize: 14, color: COLORS.primary, fontWeight: '500', marginLeft: 6 },
  timeSlotTextActive: { color: COLORS.white },
  bookButton: {
    backgroundColor: COLORS.success, borderRadius: BORDER_RADIUS.lg,
    paddingVertical: 16, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', marginTop: SPACING.sm, ...SHADOWS.small,
  },
  bookButtonDisabled: { opacity: 0.7 },
  bookButtonText: { color: COLORS.white, fontSize: 17, fontWeight: '600', marginLeft: 8 },
});
