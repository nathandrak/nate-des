'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { ProfileCompletionModal } from '@/components/ProfileCompletionModal';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

interface UserProfile {
  fullName: string;
  phoneNumber: string;
  email: string;
  address: string;
}

export default function HomePage() {
  const { t, isRTL } = useLanguage();
  const [isProfileComplete, setIsProfileComplete] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [pickupLocation, setPickupLocation] = useState('');
  const [destination, setDestination] = useState('');

  useEffect(() => {
    // Check if profile exists in localStorage
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      setUserProfile(profile);
      setIsProfileComplete(true);
    }
  }, []);

  const handleRequestRide = () => {
    if (!isProfileComplete) {
      setShowModal(true);
    } else {
      if (pickupLocation && destination) {
        alert(t.rideRequested);
        setPickupLocation('');
        setDestination('');
      } else {
        alert(t.fillAllFields);
      }
    }
  };

  const handleSaveProfile = (profile: UserProfile) => {
    setUserProfile(profile);
    setIsProfileComplete(true);
    localStorage.setItem('userProfile', JSON.stringify(profile));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className={`text-2xl font-bold text-blue-600 ${isRTL ? 'text-right' : 'text-left'}`}>
              {t.appTitle}
            </h1>
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Profile Status Card */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={isRTL ? 'text-right' : 'text-left'}>
                <h2 className="text-lg font-semibold text-gray-800">{t.profile}</h2>
                <p className={`text-sm ${isProfileComplete ? 'text-green-600' : 'text-red-600'}`}>
                  {isProfileComplete ? '✓ ' + t.completeProfile : '✗ ' + t.profileIncomplete}
                </p>
              </div>
              {!isProfileComplete && (
                <button
                  onClick={() => setShowModal(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {t.completeProfile}
                </button>
              )}
            </div>
            {isProfileComplete && userProfile && (
              <div className={`mt-4 text-sm text-gray-600 ${isRTL ? 'text-right' : 'text-left'}`}>
                <p><strong>{t.fullName}:</strong> {userProfile.fullName}</p>
                <p><strong>{t.phoneNumber}:</strong> {userProfile.phoneNumber}</p>
              </div>
            )}
          </div>

          {/* Ride Request Card */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className={`text-xl font-bold text-gray-800 mb-4 ${isRTL ? 'text-right' : 'text-left'}`}>
              {t.requestRide}
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium text-gray-700 mb-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                  {t.pickupLocation}
                </label>
                <input
                  type="text"
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    isRTL ? 'text-right' : 'text-left'
                  }`}
                  placeholder={t.pickupLocation}
                  disabled={!isProfileComplete}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium text-gray-700 mb-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                  {t.destination}
                </label>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    isRTL ? 'text-right' : 'text-left'
                  }`}
                  placeholder={t.destination}
                  disabled={!isProfileComplete}
                />
              </div>

              <button
                onClick={handleRequestRide}
                className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                  isProfileComplete
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {t.requestRide}
              </button>

              {!isProfileComplete && (
                <p className={`text-sm text-red-600 ${isRTL ? 'text-right' : 'text-left'}`}>
                  {t.profileIncompleteMessage}
                </p>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Profile Completion Modal */}
      <ProfileCompletionModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSave={handleSaveProfile}
      />
    </div>
  );
}
