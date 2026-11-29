import BasePopup from './BasePopup';

const BirthdayPopup = () => (
  <BasePopup
    storageKey="hasSeenBirthdayPopup"
    imageSrc="/poster_birthday.webp"
    imageAlt="Birthday Poster"
    showFireworks={true}
  />
);

export default BirthdayPopup;
