import axios from 'axios';

export default axios.create({
  baseURL: 'https://api.rawg.io/api',
  params: {
    key: 'be0b702a1ffc497996e3453fa62963ae',
  },
});
