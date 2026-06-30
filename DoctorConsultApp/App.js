import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { BackHandler, Platform } from 'react-native';
import SplashScreen from './src/screens/SplashScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import DoctorListScreen from './src/screens/DoctorListScreen';
import DoctorDetailsScreen from './src/screens/DoctorDetailsScreen';
import BookAppointmentScreen from './src/screens/BookAppointmentScreen';
import SuccessScreen from './src/screens/SuccessScreen';
import ErrorBoundary from './src/components/ErrorBoundary';

export default function App() {
  // Handle Android back button
  useEffect(() => {
    if (Platform.OS === 'android') {
      const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
        return true; // Let React Navigation handle it (or prevent exit)
      });
      return () => backHandler.remove();
    }
  }, []);
  const [currentScreen, setCurrentScreen] = useState('SPLASH');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [lastAppointment, setLastAppointment] = useState(null);

  const handleSplashFinish = () => setCurrentScreen('WELCOME');
  const handleGetStarted = () => setCurrentScreen('DOCTOR_LIST');
  const handleDoctorSelect = (doctor) => {
    setSelectedDoctor(doctor);
    setCurrentScreen('DOCTOR_DETAILS');
  };
  const handleBookFromDetails = (doctor) => {
    setSelectedDoctor(doctor);
    setCurrentScreen('BOOK_APPOINTMENT');
  };
  const handleAppointmentSuccess = (appointment) => {
    setLastAppointment(appointment);
    setCurrentScreen('SUCCESS');
  };
  const handleBackHome = () => {
    setSelectedDoctor(null);
    setLastAppointment(null);
    setCurrentScreen('DOCTOR_LIST');
  };
  const handleBackToDetails = () => setCurrentScreen('DOCTOR_DETAILS');

  return (
    <ErrorBoundary>
      <StatusBar style="light" />
      {currentScreen === 'SPLASH' && <SplashScreen onFinish={handleSplashFinish} />}
      {currentScreen === 'WELCOME' && <WelcomeScreen onGetStarted={handleGetStarted} />}
      {currentScreen === 'DOCTOR_LIST' && <DoctorListScreen onDoctorSelect={handleDoctorSelect} />}
      {currentScreen === 'DOCTOR_DETAILS' && selectedDoctor && (
        <DoctorDetailsScreen
          doctor={selectedDoctor}
          onBack={() => setCurrentScreen('DOCTOR_LIST')}
          onBook={handleBookFromDetails}
        />
      )}
      {currentScreen === 'BOOK_APPOINTMENT' && selectedDoctor && (
        <BookAppointmentScreen
          doctor={selectedDoctor}
          onBack={handleBackToDetails}
          onSuccess={handleAppointmentSuccess}
        />
      )}
      {currentScreen === 'SUCCESS' && lastAppointment && (
        <SuccessScreen appointment={lastAppointment} onBackHome={handleBackHome} />
      )}
    </ErrorBoundary>
  );
}
