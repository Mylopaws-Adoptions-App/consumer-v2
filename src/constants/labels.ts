import { PreferredOption } from '@/types/enum';
import images from './images';

export const preferredOptionsLabels = {
  [PreferredOption.Adopt]: {
    label: 'Adopt',
    value: PreferredOption.Adopt,
    avatarImage: images.kittenAvatar,
    avatarBackgroundTheme: 'bg-secondary-blue',
  },
  [PreferredOption.Rescue]: {
    label: 'Rescue',
    value: PreferredOption.Rescue,
    avatarImage: images.protectAvatar,
    avatarBackgroundTheme: 'bg-secondary-yellow',
  },
  [PreferredOption.PetParent]: {
    label: 'Pet Parent',
    value: PreferredOption.PetParent,
    avatarImage: images.petCareAvatar,
    avatarBackgroundTheme: 'bg-secondary-green',
  },
};

export const days = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];
