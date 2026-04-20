export const sanitizeChatInput = (input: string): string => {
  const withoutControlChars = Array.from(input)
    .map((char) => {
      const code = char.charCodeAt(0);
      return (code <= 31 || code === 127) ? ' ' : char;
    })
    .join('');

  return withoutControlChars
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 1000);
};
