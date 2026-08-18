import type { Game } from '@/hooks/useGames';
import { Card, Image } from '@chakra-ui/react';
import PlatformIconList from './PlatformIconList';

interface Props {
  game: Game;
}

const GameCard = ({ game }: Props) => {
  return (
    <Card.Root maxW="sm" overflow="hidden" borderRadius={'10px'}>
      <Image src={game.background_image} />
      <Card.Body gap="2">
        <Card.Title fontSize={'2xl'}>{game.name}</Card.Title>
        <PlatformIconList
          platforms={game.parent_platforms.map((p) => p.platform)}
        />
      </Card.Body>
    </Card.Root>
  );
};

export default GameCard;
