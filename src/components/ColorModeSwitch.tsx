import { HStack, Text } from '@chakra-ui/react';
import { ColorModeButton, useColorMode } from './ui/color-mode';

const ColorModeSwitch = () => {
  const { colorMode } = useColorMode();

  return (
    <HStack>
      <ColorModeButton />
      {colorMode === 'dark' && <Text whiteSpace={'nowrap'}>Dark Mode</Text>}
      {colorMode === 'light' && <Text whiteSpace={'nowrap'}>Light Mode</Text>}
    </HStack>
  );
};

export default ColorModeSwitch;
