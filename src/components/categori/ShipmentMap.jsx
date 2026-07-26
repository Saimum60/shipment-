import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  Popup,
  ZoomControl,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import { FiSearch } from "react-icons/fi";

const start = [37.7749, -122.4194]; // San Francisco
const end = [40.7128, -74.006]; // New York

const route = [start, end];

const markerIcon = new L.Icon({
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
});

const ShipmentMap =()=> {
  return (
    <div className="relative h-[600px] rounded-3xl overflow-hidden bg-white shadow">

      {/* Search Box */}
      <div className="absolute left-5 top-5 z-[1000] w-72">
        <div className="relative">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

          <input
            placeholder="Search by Shipping ID..."
            className="w-full h-12 rounded-xl bg-white pl-11 pr-4 shadow outline-none"
          />
        </div>
      </div>

      {/* Shipment Card */}
      <div className="absolute bottom-5 left-5  right-5 z-[1000] bg-white rounded-2xl p-5 shadow-xl">

        <div className="flex justify-between">

          <div>
            <h2 className="text-xl font-bold">
              #SH8743921
            </h2>

            <div className="space-x-2">
                <span className="bg-violet-100 text-violet-600 px-3 py-1 rounded-full text-sm">
              In Transit
            </span>
            <span className="text-[#757575] font-nunito">On Schedule</span>
            </div>
          </div>

          <div className="text-right">
            <p className="text-gray-400 text-sm">
              Courier
            </p>

            <h3 className="font-semibold">
              Daniel Cooper
            </h3>
          </div>

          

        </div>
        <div className="flex justify-between pt-5">
            <div>
                <h2 className="text-[#333333] font-semibold font-nunito text-lg">San Francisco, CA, USA</h2>
                <p className="text-[#757575] font-normal text-sm">Mar 19, 2035 – 10:30 AM</p>
            </div>
            <div>
                <h3 className="text-right text-[#333333] font-semibold font-nunito text-lg">New York, NY, USA</h3>
                <p className="text-[#757575] font-normal text-sm">Mar 23, 2035 – 03:00 PM (estimated)</p>
            </div>
          </div>

      </div>

      {/* Live Map */}
      <MapContainer
        center={[39.5, -98]}
        zoom={4}
        zoomControl={false}
        className="h-full w-full"
      >
        <ZoomControl position="topright" />

        <TileLayer
          attribution="&copy; OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={start} icon={markerIcon}>
          <Popup>San Francisco</Popup>
        </Marker>

        <Marker position={end} icon={markerIcon}>
          <Popup>New York</Popup>
        </Marker>

        <Polyline
          positions={route}
          pathOptions={{
            color: "#7C5CFC",
            weight: 6,
          }}
        />
      </MapContainer>

    </div>
  );
}

export default ShipmentMap