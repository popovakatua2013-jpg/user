import fetchData from './http';

export function getLevel(userId) {
  const url = 'https://server/user/' + userId;
  const response = fetchData(url);

  if (response && response.status === 'ok') {
    return 'Ваш текущий уровень: ' + response.level;
  }

  return 'Информация об уровне временно недоступна';
}
