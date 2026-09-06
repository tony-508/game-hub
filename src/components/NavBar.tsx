import { HStack, Image } from '@chakra-ui/react';
import logo from '../assets/logo.webp';
import ColorModeSwitch from './ColorModeSwitch';
import SearchInput from './SearchInput';

interface Props {
  onSearch: (searchText: string) => void;
}

const NavBar = ({ onSearch }: Props) => {
  return (
    <HStack
      backgroundColor={'bg.panel'}
      padding={'10px'}
      pos={'fixed'}
      width="100vw"
      zIndex="sticky"
      paddingX={{ lg: 10 }}
    >
      <Image src={logo} boxSize={'60px'} />
      <SearchInput onSearch={onSearch} />
      <ColorModeSwitch />
    </HStack>
  );
};

export default NavBar;
