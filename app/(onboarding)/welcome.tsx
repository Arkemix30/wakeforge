import React from 'react';
import { View, Text, SafeAreaView } from 'react-native';
import { router } from 'expo-router';
import { MotiView } from 'moti';
import { Button } from '@/components/ui/Button';

export default function WelcomeScreen() {
  const handleGetStarted = () => {
    router.push('/(onboarding)/permissions');
  };

  const handleLearnMore = () => {
    // Could navigate to an info screen or show modal
    console.log('Learn more');
  };

  return (
    <SafeAreaView className="flex-1 bg-app-bg">
      <View className="flex-1 justify-center items-center px-screen-padding">
        <MotiView
          from={{ opacity: 0, translateY: -20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 600 }}
          className="items-center mb-12"
        >
          <Text className="text-display-huge text-text-primary font-medium text-center mb-4">
            Wake Up on Time.
          </Text>
          <Text className="text-display-huge text-action-red font-medium text-center mb-6">
            Every Time.
          </Text>
          <Text className="text-body-main text-text-secondary text-center px-4">
            Complete tasks to stop your alarm.
          </Text>
        </MotiView>

        <MotiView
          from={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'timing', duration: 500, delay: 300 }}
          className="w-full"
        >
          <Button
            title="Get Started"
            variant="primary"
            onPress={handleGetStarted}
            style={{ marginBottom: 12 }}
          />
          <Button
            title="Learn More"
            variant="secondary"
            onPress={handleLearnMore}
          />
        </MotiView>
      </View>
    </SafeAreaView>
  );
}

