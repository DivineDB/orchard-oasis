import { StayPageHeader } from "@/components/stay/StayPageHeader";
import {
  RoomDetailBlock,
  type RoomSpec,
} from "@/components/stay/RoomDetailBlock";
import { HouseEssentialsSection } from "@/components/stay/HouseEssentialsSection";

const ROOMS: RoomSpec[] = [
  {
    id: "room-1",
    title: "[Room 1 Name]",
    occupancy: "[Occupancy: e.g., Up to 2–3 guests]",
    bedSetup: "[Bed setup: e.g., 1 King bed + 1 daybed]",
    amenities: [
      "[Amenity slot 1 — e.g., Private balcony / sit-out]",
      "[Amenity slot 2 — e.g., Attached bathroom + geyser]",
      "[Amenity slot 3 — e.g., Room heater]",
      "[Amenity slot 4 — e.g., Wi-Fi / workspace desk]",
    ],
  },
  {
    id: "room-2",
    title: "[Room 2 Name]",
    occupancy: "[Occupancy: e.g., Up to 2–4 guests]",
    bedSetup: "[Bed setup: e.g., 1 Queen bed + extra mattress]",
    amenities: [
      "[Amenity slot 1]",
      "[Amenity slot 2]",
      "[Amenity slot 3]",
      "[Amenity slot 4]",
    ],
  },
  {
    id: "room-3",
    title: "[Room 3 Name]",
    occupancy: "[Occupancy: e.g., Up to 4 guests]",
    bedSetup: "[Bed setup: e.g., 2 Double beds / Family suite]",
    amenities: [
      "[Amenity slot 1]",
      "[Amenity slot 2]",
      "[Amenity slot 3]",
      "[Amenity slot 4]",
    ],
  },
];

export default function StayPage() {
  return (
    <>
      <StayPageHeader />
      <section aria-label="Room Details">
        {ROOMS.map((room) => (
          <RoomDetailBlock key={room.id} room={room} />
        ))}
      </section>
      <HouseEssentialsSection />
    </>
  );
}

