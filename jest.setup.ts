jest.mock('react-native-reanimated', () => {
  const { ScrollView, View } = require('react-native');

  return {
    __esModule: true,
    default: {
      ScrollView,
      View,
    },
    interpolate: (_value: number, _input: number[], output: number[]) => output[1] ?? output[0],
    useAnimatedScrollHandler: (handlers: unknown) => handlers,
    useAnimatedStyle: (factory: () => unknown) => factory(),
    useSharedValue: (initialValue: unknown) => ({ value: initialValue }),
    withSpring: (value: unknown) => value,
  };
});

jest.mock('react-native-gesture-handler', () => {
  const React = require('react');
  const { View } = require('react-native');

  const chainableGesture = {
    onBegin() {
      return this;
    },
    onFinalize() {
      return this;
    },
    onUpdate() {
      return this;
    },
  };

  return {
    Gesture: {
      Pan: () => chainableGesture,
    },
    GestureDetector: ({ children }: { children: React.ReactNode }) =>
      React.createElement(React.Fragment, null, children),
    GestureHandlerRootView: View,
  };
});

jest.mock('expo-router', () => ({
  Redirect: () => null,
  Stack: {
    Screen: () => null,
  },
  router: {
    back: jest.fn(),
    push: jest.fn(),
    replace: jest.fn(),
  },
  useLocalSearchParams: jest.fn(() => ({})),
}));

jest.mock('expo-document-picker', () => ({
  getDocumentAsync: jest.fn(),
}));
