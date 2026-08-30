import type { Platform } from '@/hooks/useGames';
import { HStack, Icon } from '@chakra-ui/react';
import type { IconType } from 'react-icons';
import { BsGlobe, BsNintendoSwitch } from 'react-icons/bs';
import {
  FaAndroid,
  FaApple,
  FaLinux,
  FaPlaystation,
  FaWindows,
  FaXbox,
} from 'react-icons/fa';
import { MdPhoneIphone } from 'react-icons/md';

interface Props {
  platforms: Platform[];
}

const PlatformIconList = ({ platforms }: Props) => {
  const iconMap: { [key: string]: IconType } = {
    pc: FaWindows,
    playstation: FaPlaystation,
    xbox: FaXbox,
    nintendo: BsNintendoSwitch,
    mac: FaApple,
    linux: FaLinux,
    android: FaAndroid,
    ios: MdPhoneIphone,
    web: BsGlobe,
  };

  return (
    <HStack marginY={'10px'}>
      {platforms.map((platform) => {
        const icon = iconMap[platform.slug];

        if (!icon) return null;

        return <Icon key={platform.id} as={icon} color={'gray.500'} />;
      })}
    </HStack>
  );
};

export default PlatformIconList;
