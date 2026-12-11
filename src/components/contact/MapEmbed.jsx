import { clinic } from "../../data/clinic";

export default function MapEmbed() {
  return (
    <div className="map">
      <iframe
        title="Map showing Drakes Pharmacy, 1A Aintree Road, Bootle"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src={clinic.mapEmbedUrl}
      />
    </div>
  );
}
