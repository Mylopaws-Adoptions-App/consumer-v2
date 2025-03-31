import { HrefOutputParams } from 'expo-router';
import images from './images';

export const martTabCtas = {
  dogFood: {
    backgroundStyles: 'bg-primary',
    textStyle: 'text-primary-foreground',
    title: 'Dog Food',
    subtitle: 'Because your dog deserves the best',
    avatarImage: images.dogFoodAvatar,
  },
  catFood: {
    backgroundStyles: 'bg-secondary-yellow',
    textStyle: 'text-secondary-yellow-foreground',
    title: 'Cat Food',
    subtitle: 'Because your cat deserves the best',
    avatarImage: images.catFoodAvatar,
  },
  petTravel: {
    backgroundStyles: 'bg-secondary-blue',
    textStyle: 'text-secondary-blue-foreground',
    title: 'Travel',
    subtitle: 'Because your pett deserves the best',
    avatarImage: images.petTravelAvatar,
    href: '/travel',
  },
  petBoarding: {
    backgroundStyles: 'bg-secondary-olive',
    textStyle: 'text-secondary-olive-foreground',
    title: 'Pet Boarding',
    subtitle: 'Because your pett dewwfwfweesesefesfrves the best',
    avatarImage: images.petBoardingAvatar,
  },
  petExperiences: {
    backgroundStyles: 'bg-secondary-aqua',
    textStyle: 'text-secondary-aqua-foreground',
    title: 'Pet Experiences',
    subtitle: 'Because your pet deserves the best',
    avatarImage: images.petExperiencesAvatar,
  },
};

export const travelCategories: Record<
  string,
  { value: string; label: string; route: HrefOutputParams['pathname'] }
> = {
  intracity: {
    value: 'intracity',
    label: 'Intracity',
    route: '/(protected)/travel/(intracity)/step1.screen',
  },
  outStation: {
    value: 'out-station',
    label: 'Out Station',
    route: '/(protected)/travel/out-station',
  },
  trains: {
    value: 'trains',
    label: 'Trains',
    route: '/(protected)/travel/trains',
  },
  flights: {
    value: 'flights',
    label: 'Flights',
    route: '/(protected)/travel/flights',
  },
};

export const myPets = [
  {
    id: 'doggo',
    profileImageUrl:
      'https://cdn.pixabay.com/photo/2018/05/17/20/57/dog-3409663_960_720.jpg',
  },
  {
    id: 'eagly',
    profileImageUrl:
      'https://cdn.pixabay.com/photo/2014/11/29/19/33/bald-eagle-550804_960_720.jpg',
  },
  {
    id: 'catty',
    profileImageUrl:
      'https://cdn.pixabay.com/photo/2020/05/17/20/21/cat-5183427_960_720.jpg',
  },
];
