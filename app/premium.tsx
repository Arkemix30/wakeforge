import React, { useState } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { MotiView } from 'moti';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { usePreferencesStore } from '@/store/preferencesStore';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';

const PREMIUM_FEATURES = [
  { icon: 'camera', label: 'Photo Tasks', description: 'Take photos to dismiss alarms' },
  { icon: 'qr-code', label: 'QR Code Tasks', description: 'Scan QR codes to wake up' },
  { icon: 'analytics', label: 'Detailed Analytics', description: 'Advanced insights and reports' },
  { icon: 'cloud', label: 'Cloud Sync', description: 'Sync across all your devices' },
  { icon: 'musical-notes', label: 'Custom Sounds', description: 'Upload your own alarm sounds' },
  { icon: 'infinite', label: 'Unlimited Alarms', description: 'Create as many alarms as you need' },
];

export default function PremiumScreen() {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('yearly');
  const { setPremium } = usePreferencesStore();
  
  const glowOpacity = useSharedValue(0.5);

  React.useEffect(() => {
    glowOpacity.value = withRepeat(
      withTiming(1, {
        duration: 2000,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true
    );
  }, []);

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  const handleUpgrade = async () => {
    // Mock premium purchase
    await setPremium(true);
    router.back();
  };

  return (
    <SafeAreaView className="flex-1 bg-app-bg">
      <View className="flex-row items-center justify-between px-screen-padding py-4 border-b border-surface-elevated">
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="close" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <Text className="text-heading-1 text-text-primary font-bold">
          Premium
        </Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView className="flex-1 px-screen-padding">
        <View className="py-8">
          {/* Hero Section */}
          <MotiView
            from={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'timing', duration: 400 }}
            className="items-center mb-8"
          >
            <Animated.View style={glowStyle} className="absolute">
              <View className="w-32 h-32 bg-accent-yellow rounded-full opacity-30" />
            </Animated.View>
            <Ionicons name="star" size={64} color="#FFD700" style={{ marginTop: 16 }} />
            <Text className="text-heading-1 text-text-primary font-bold mt-4 mb-2">
              Unlock Premium
            </Text>
            <Text className="text-body-main text-text-secondary text-center">
              Get access to advanced features and take your wake-up game to the next level
            </Text>
          </MotiView>

          {/* Pricing Options */}
          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 400, delay: 100 }}
            className="mb-8"
          >
            <View className="flex-row gap-3">
              <TouchableOpacity
                onPress={() => setSelectedPlan('monthly')}
                className={`
                  flex-1 rounded-card p-card-padding items-center
                  ${selectedPlan === 'monthly' ? 'bg-action-red border-2 border-action-red' : 'bg-surface-elevated border-2 border-transparent'}
                `}
                activeOpacity={0.7}
              >
                <Text className={`text-heading-2 font-semibold mb-1 ${selectedPlan === 'monthly' ? 'text-white' : 'text-text-primary'}`}>
                  Monthly
                </Text>
                <Text className={`text-body-main ${selectedPlan === 'monthly' ? 'text-white opacity-80' : 'text-text-secondary'}`}>
                  $4.99/mo
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setSelectedPlan('yearly')}
                className={`
                  flex-1 rounded-card p-card-padding items-center relative
                  ${selectedPlan === 'yearly' ? 'bg-action-red border-2 border-action-red' : 'bg-surface-elevated border-2 border-transparent'}
                `}
                activeOpacity={0.7}
              >
                {selectedPlan === 'yearly' && (
                  <View className="absolute -top-2 bg-accent-yellow px-2 py-1 rounded">
                    <Text className="text-caption text-black font-bold">RECOMMENDED</Text>
                  </View>
                )}
                <Text className={`text-heading-2 font-semibold mb-1 ${selectedPlan === 'yearly' ? 'text-white' : 'text-text-primary'}`}>
                  Yearly
                </Text>
                <Text className={`text-body-main ${selectedPlan === 'yearly' ? 'text-white opacity-80' : 'text-text-secondary'}`}>
                  $39.99/yr
                </Text>
                <Text className={`text-caption mt-1 ${selectedPlan === 'yearly' ? 'text-white opacity-60' : 'text-text-tertiary'}`}>
                  Save 33%
                </Text>
              </TouchableOpacity>
            </View>
          </MotiView>

          {/* Features */}
          <View className="mb-8">
            {PREMIUM_FEATURES.map((feature, index) => (
              <MotiView
                key={feature.label}
                from={{ opacity: 0, translateX: -20 }}
                animate={{ opacity: 1, translateX: 0 }}
                transition={{ type: 'timing', duration: 300, delay: 200 + index * 50 }}
              >
                <Card variant="elevated" style={{ marginBottom: 12 }}>
                  <View className="flex-row items-center">
                    <Ionicons name={feature.icon as any} size={32} color="#FFD700" />
                    <View className="ml-4 flex-1">
                      <Text className="text-heading-2 text-text-primary">
                        {feature.label}
                      </Text>
                      <Text className="text-body-main text-text-secondary">
                        {feature.description}
                      </Text>
                    </View>
                  </View>
                </Card>
              </MotiView>
            ))}
          </View>

          {/* CTA */}
          <MotiView
            from={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'timing', duration: 400, delay: 600 }}
          >
            <Animated.View style={glowStyle}>
              <Button
                title={`Upgrade Now - ${selectedPlan === 'monthly' ? '$4.99/month' : '$39.99/year'}`}
                variant="primary"
                onPress={handleUpgrade}
              />
            </Animated.View>
          </MotiView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

