import { getLevel } from '../src/user.js';
import fetchData from '../src/http';

jest.mock('../src/http');

beforeEach(() => {
  fetchData.mockReset();
});

test('returns level on successful response', () => {
  fetchData.mockReturnValue({ status: 'ok', level: 5 });
  expect(getLevel(1)).toBe('Ваш текущий уровень: 5');
  expect(fetchData).toHaveBeenCalledWith('https://server/user/1');
});

test('returns fallback message when status is not ok', () => {
  fetchData.mockReturnValue({});
  expect(getLevel(2)).toBe('Информация об уровне временно недоступна');
});

test('returns fallback message when response is undefined', () => {
  fetchData.mockReturnValue(undefined);
  expect(getLevel(3)).toBe('Информация об уровне временно недоступна');
});
