const PLAYER_NAME_MIN_LENGHT = 3;
const PLAYER_NAME_MAX_LENGHT = 18;

export const normalizeName = (value: string) => value.trim();

export const isNameTooShort = (name: string) => {
  return normalizeName(name).length < PLAYER_NAME_MIN_LENGHT;
};

export const isNameTooLong = (name: string) => {
  return normalizeName(name).length > PLAYER_NAME_MAX_LENGHT;
};

export const isValidName = (name: string) =>
  !isNameTooShort(name) && !isNameTooLong(name);
