import React from 'react';
import { Modal as RNModal, View, TouchableOpacity, StyleSheet } from 'react-native';
import { MotiView } from 'moti';

interface ModalProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  dismissible?: boolean;
}

export function Modal({ visible, onClose, children, dismissible = true }: ModalProps) {
  return (
    <RNModal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={dismissible ? onClose : undefined}
    >
      <TouchableOpacity
        activeOpacity={1}
        onPress={dismissible ? onClose : undefined}
        style={styles.overlay}
      >
        <MotiView
          from={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.9 }}
          transition={{ type: 'timing', duration: 200 }}
        >
          <TouchableOpacity activeOpacity={1} onPress={(e) => e.stopPropagation()}>
            <View className="bg-surface-elevated rounded-card p-card-padding">
              {children}
            </View>
          </TouchableOpacity>
        </MotiView>
      </TouchableOpacity>
    </RNModal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
});

