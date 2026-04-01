import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import React from 'react';

const EmptyListComponent = () => {
  return (
    <View className="flex-1 items-center justify-center mt-20 px-6">
      <Text className="text-5xl mb-4">🛒</Text>

      <Text className="text-lg font-semibold text-foreground text-center">
        Your list is empty
      </Text>

      <Text className="text-sm dark:text-white text-center mt-2 leading-5">
        Start by adding grocery items to keep track of what you need.
      </Text>

      <Pressable
        onPress={() => router.push('/(tabs)/planner')}
        className="mt-6 rounded-2xl bg-primary px-5 py-3 active:opacity-80"
      >
        <Text className="text-sm font-semibold text-primary-foreground">
          Add your first item
        </Text>
      </Pressable>
    </View>
  );
};

export default EmptyListComponent;