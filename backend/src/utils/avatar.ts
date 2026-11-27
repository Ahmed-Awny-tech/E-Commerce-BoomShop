
import { Style, Avatar } from '@dicebear/core';
import lorelei from '@dicebear/styles/lorelei.json' with {
  type: 'json'
};

const genAvatar = (seed: string): string => {
  const style = new Style(lorelei);

  const avatar = new Avatar(style, {
    seed,
  });

  return avatar.toString();
};

export default genAvatar;
