import type { Game } from '@/hooks/useGames';
import getCroppedImageUrl from '@/services/image-url';
import { Card, HStack, Image } from '@chakra-ui/react';
import CriticScore from './CriticScore';
import PlatformIconList from './PlatformIconList';

interface Props {
  game: Game;
}

const GameCard = ({ game }: Props) => {
  return (
    <Card.Root maxW="sm" overflow="hidden" borderRadius={'10px'}>
      <Image src={getCroppedImageUrl(game.background_image)} />
      <Card.Body gap="2">
        <Card.Title fontSize={'2xl'}>{game.name}</Card.Title>
        <HStack justifyContent="space-between">
          <PlatformIconList
            platforms={game.parent_platforms.map((p) => p.platform)}
          />
          <CriticScore score={game.metacritic} />
        </HStack>
      </Card.Body>
    </Card.Root>
  );
};

export default GameCard;
