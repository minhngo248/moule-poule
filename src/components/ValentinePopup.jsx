import BasePopup from './BasePopup';

const ValentinePopup = () => (
  <BasePopup
    storageKey="hasSeenValentinePopup"
    imageSrc="/poster_valentine.webp"
    imageAlt="Valentine Poster"
    showFireworks={true}
  />
);

export default ValentinePopup;
