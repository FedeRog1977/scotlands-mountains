export const getSanitizedUrlGaelicEnglishString = (string: string): string =>
  string
    // Symbols
    .replace('(', '')
    .replace(')', '')
    .replace("'", '')

    // Special alphabetical characters
    .replace('à', 'a')
    .replace('ò', 'o')
    .replace('ù', 'u')

    // Format
    .toLowerCase()
    .split(' ')
    .join('-');
