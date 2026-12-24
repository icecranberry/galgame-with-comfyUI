import { getUserImageName } from './userSearch.js';
import { config } from '../config.js';
import { userLooks } from '../db/userParticipation.js';

// A drawing reference only. Never persist this object in characters or use it as a schedule owner.
export function userSubject(db, nickname) {
  const { appearance, persona } = config.user;
  const look = userLooks(db).map(item => item.description).join('\n');
  const visual = [appearance?.trim(), look && '当前造型（优先于原有着装）：' + look].filter(Boolean).join('\n');
  return {
    id: 'user', isUser: true, display_name: getUserImageName(nickname), name: 'user',
    appearance: visual, supplement: persona?.trim() || '',
    reference: [visual, persona?.trim()].filter(Boolean).join('\n'),
  };
}
