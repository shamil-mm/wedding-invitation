import { QRCodeSVG } from 'qrcode.react';
import { Images } from 'lucide-react';
import PillButton from './PillButton.jsx';
import { photoAlbum } from '../data/weddingData.js';

/**
 * A scannable code that takes guests to the wedding photographs, with a button
 * for people already reading the invitation on their phone, who cannot scan
 * their own screen.
 *
 * Until `photoAlbum.url` is filled in (weddingData.js), the code points at this
 * invitation's own address as a stand-in.
 */
export default function PhotoAlbumCode() {
  const address = photoAlbum.url ?? window.location.href.split('?')[0];

  return (
    <div className="album">
      <h3 className="script album__title">{photoAlbum.title}</h3>
      <p className="lead album__description">{photoAlbum.description}</p>

      <div className="album__code">
        <QRCodeSVG
          value={address}
          level="M"
          marginSize={0}
          bgColor="#ffffff"
          fgColor="#1c1411"
          title="QR code for the wedding photo album"
        />
      </div>

      <PillButton variant="outline" href={address} className="album__button">
        <Images aria-hidden="true" strokeWidth={1.6} />
        {photoAlbum.buttonLabel}
      </PillButton>
    </div>
  );
}
