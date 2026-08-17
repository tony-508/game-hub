import { HStack } from '@chakra-ui/react';
import { ColorModeButton, useColorMode } from './ui/color-mode';

const ColorModeSwitch = () => {
  const { colorMode } = useColorMode();

  return (
    <HStack>
      <ColorModeButton />
      {colorMode === 'dark' && <p>Dark Mode</p>}
      {colorMode === 'light' && <p>Light Mode</p>}
    </HStack>
  );
};

export default ColorModeSwitch;
