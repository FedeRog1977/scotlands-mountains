'use client';

// import 'leaflet/dist/leaflet.css';
import {
  // L,
  // LatLng,
  LatLngBoundsExpression,
} from 'leaflet';
import { FC, SetStateAction } from 'react';
import {
  MapContainer,
  TileLayer,
  // Marker,
  // Polyline,
  // useMapEvents,
} from 'react-leaflet';

type Props = {
  position: number;
  setPosition: <T>(value: SetStateAction<T>) => void;
  actual: {
    lat: number;
    lng: number;
  };
  disabled: boolean;
};

// const redIcon = new L.Icon({
//   // iconUrl: `${process.env.PUBLIC_URL}/images/marker-icon-red.png`,
//   // shadowUrl: `${process.env.PUBLIC_URL}/images/marker-shadow.png`,
//   iconSize: [25, 41],
//   iconAnchor: [12, 41],
// });

// const greenIcon = new L.Icon({
//   // iconUrl: `${process.env.PUBLIC_URL}/images/marker-icon-green.png`,
//   // shadowUrl: `${process.env.PUBLIC_URL}/images/marker-shadow.png`,
//   iconSize: [25, 41],
//   iconAnchor: [12, 41],
// });

// const ClickMarker: FC<Omit<Props, 'position' | 'actual'>> = ({ setPosition, disabled }) => {
//   useMapEvents({
//     click(e) {
//       if (!disabled) {
//         setPosition<LatLng>(e.latlng);
//       }
//     },
//   });

//   return null;
// };

export const ScotlandMap: FC<Omit<Props, 'disabled'>> = () =>
  // { position, setPosition, actual }
  {
    const bounds: LatLngBoundsExpression = [
      [54.5, -8.5],
      [60.9, -0.5],
    ];

    return (
      <MapContainer
        bounds={bounds}
        maxBounds={bounds}
        maxBoundsViscosity={1}
        className="h-full w-full"
      >
        <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {/* <ClickMarker position={position} setPosition={setPosition} disabled={Boolean(actual)} /> */}

        {/* Player Guess */}
        {/* {position ? <Marker position={[position.lat, position.lng]} icon={redIcon} /> : null} */}

        {/* Actual Location */}
        {/* {actual ? <Marker position={[actual.lat, actual.lng]} icon={greenIcon} /> : null} */}

        {/* Line Between Guess and Answer */}
        {/* {position && actual ? (
        <Polyline
          positions={[
            [position.lat, position.lng],
            [actual.lat, actual.lng],
          ]}
          pathOptions={{
            color: 'blue',
            weight: 4,
          }}
        />
      ) : null} */}
      </MapContainer>
    );
  };
