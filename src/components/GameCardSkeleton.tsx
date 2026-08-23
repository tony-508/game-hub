import { Box, Card, Skeleton, SkeletonText } from '@chakra-ui/react';

const GameCardSkeleton = () => {
  return (
    <Card.Root overflow="hidden" borderRadius={'10px'}>
      <Box height="200px" minWidth="300px" width="100%">
        <Skeleton height="100%" width="100%" />
      </Box>
      <Card.Body gap={'2'}>
        <SkeletonText noOfLines={3} />
      </Card.Body>
    </Card.Root>
  );
};

export default GameCardSkeleton;
