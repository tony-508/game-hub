import { Button, Menu, MenuItem, Portal } from '@chakra-ui/react';
import { BsChevronDown } from 'react-icons/bs';

const SortSelector = () => {
  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button variant="outline" size="sm">
          Order by: Relvance <BsChevronDown />
        </Button>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.ItemGroup>
              <MenuItem value="Relevance">Relevance</MenuItem>
              <MenuItem value="Date Added">Date Added</MenuItem>
              <MenuItem value="NAme">Name</MenuItem>
              <MenuItem value="Release Date">Release Date</MenuItem>
              <MenuItem value="Popularity">Popularity</MenuItem>
              <MenuItem value="Average Rating">Average Rating</MenuItem>
            </Menu.ItemGroup>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
};

export default SortSelector;
