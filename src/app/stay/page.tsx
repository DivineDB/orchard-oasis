import type { Metadata } from "next";
import { ExplorePageShell } from "@/components/explore/ExploreMotion";
import { FinalInquiryBanner } from "@/components/home/FinalInquiryBanner";
import { HouseEssentialsSection } from "@/components/stay/HouseEssentialsSection";
import { MudHouseSection } from "@/components/stay/MudHouseSection";
import {
  RoomDetailBlock,
  type RoomSpec,
} from "@/components/stay/RoomDetailBlock";
import { RoomQuickJump } from "@/components/stay/StayMotion";
import { StayPageHeader } from "@/components/stay/StayPageHeader";

export const metadata: Metadata = {
  title: "The Stay — Rooms & Mud House | Orchard Oasis Mukteshwar",
  description:
    "Explore four sunlit heritage rooms inside our Kumaoni stone house and our secluded standalone Mud House with a private kitchen and washroom in Mukteshwar.",
};

const MAIN_HOUSE_ROOMS: RoomSpec[] = [
  {
    id: "room-1",
    index: "01",
    wing: "Main House · Upper Level",
    title: "Orchard View Room",
    subtitle: "Morning light, warm wood floors, and valley windows.",
    description:
      "A bright corner bedroom framed with generous windows that pull in the crisp Mukteshwar light. Designed with warm timber flooring, woven runners, and a built-in corner desk overlooking the trees outside.",
    occupancy: "2 to 3 Guests",
    bedSetup: "1 King Bed",
    amenities: [
      "Valley-facing windows",
      "Built-in writing desk & shelves",
      "Electric kettle & tea tray",
      "Attached washroom & geyser",
      "Warm bedside sconce lighting",
      "Room heater & layered quilts",
    ],
    photos: [
      {
        src: "/img/stay/room1-main.webp",
        alt: "Sunlit Orchard View Room with wooden bed frame, woven runners, and curtained valley windows",
        caption: "Bright corner layout with wooden flooring and sunlit windows.",
      },
      {
        src: "/img/stay/room1-desk.webp",
        alt: "Warm evening sconce lighting above the wooden headboard and corner writing desk with kettle",
        caption: "Warm evening sconces beside the built-in desk and tea station.",
      },
      {
        src: "/img/stay/room1-washroom.webp",
        alt: "Attached washroom for the Orchard View Room with rain shower, stone-grey wall tiles, basin, and mirror",
        caption: "Clean attached washroom with rain shower and hot water geyser.",
      },
    ],
  },
  {
    id: "room-2",
    index: "02",
    wing: "Main House · Upper Level",
    title: "Valley Quiet Room",
    subtitle: "Calm muted tones with generous wardrobe and work space.",
    description:
      "A composed, restful double room anchored by a warm wooden headboard, soft amber sconces, and a full-height timber wardrobe with an integrated study nook — well suited for longer mountain stays or unhurried remote work.",
    occupancy: "2 to 3 Guests",
    bedSetup: "1 King Bed",
    amenities: [
      "Full-height wooden wardrobe",
      "Integrated writing desk & chair",
      "Attached washroom & geyser",
      "Warm sconce reading lights",
      "Wi-Fi suited for remote work",
      "Room heater & winter bedding",
    ],
    photos: [
      {
        src: "/img/stay/room2-main.webp",
        alt: "Wide view of the Valley Quiet Room with soft grey bedding, wooden floor, wardrobe, and work desk",
        caption: "Calm, generously spaced room built for unhurried stays.",
      },
      {
        src: "/img/stay/room2-sconce.webp",
        alt: "Close-up of the wooden headboard glowing under warm amber bedside wall sconces",
        caption: "Soft amber sconce lighting for quiet mountain evenings.",
      },
      {
        src: "/img/stay/room2-wardrobe.webp",
        alt: "Angle showing the full-height wooden wardrobe, mirror, and warm wood flooring",
        caption: "Ample timber storage for longer seasonal retreats.",
      },
      {
        src: "/img/stay/room2-washroom.webp",
        alt: "Attached washroom for the Valley Quiet Room with textured warm tiles, rain shower, vanity basin, and round mirror",
        caption: "Private attached washroom with textured tile, vanity, and rain shower.",
      },
    ],
  },
  {
    id: "room-3",
    index: "03",
    wing: "Main House · Heritage Wing",
    title: "Stone House Room",
    subtitle: "Hand-laid Kumaoni stone, arched timber beams, and a hearth.",
    description:
      "Steeped in classic hillside character, this heritage room pairs thick exposed stone walls and a painted arched timber ceiling with a traditional stone fireplace, vintage armchairs, and a doorway opening right toward the veranda.",
    occupancy: "2 to 3 Guests",
    bedSetup: "1 Queen Bed",
    amenities: [
      "Heritage exposed stone wall",
      "Traditional stone fireplace",
      "Arched painted timber ceiling",
      "Two armchairs & woven rug",
      "Attached washroom & geyser",
      "Direct veranda doorway access",
    ],
    photos: [
      {
        src: "/img/stay/room3-main.webp",
        alt: "Heritage Stone House Room with arched white timber ceiling, exposed stone wall, fireplace, vintage armchairs, and sunlit open door",
        caption:
          "Original Kumaoni stonework, timber beams, hearth, and vintage seating.",
      },
      {
        src: "/img/stay/room3-washroom.webp",
        alt: "Attached washroom for the Stone House Room with warm brown stone tiles, mosaic border, vessel sink, and mirror",
        caption:
          "Spacious attached washroom with warm mosaic tilework and vessel basin.",
      },
    ],
  },
  {
    id: "room-4",
    index: "04",
    wing: "Main House · Heritage Wing",
    title: "Hearth Family Suite",
    subtitle: "Our largest heritage room, anchored by a grand stone fireplace.",
    description:
      "Generous and full of warmth, the Hearth Family Suite brings together a main double bed in an arched wall alcove and a separate side bed beside the corner stone fireplace. Ideal for families or small groups who want to stay together under one roof.",
    occupancy: "3 to 4 Guests",
    bedSetup: "1 Double Bed + 1 Side Bed",
    amenities: [
      "Corner stone fireplace",
      "Spacious family layout",
      "Electric kettle & tea table",
      "Layered wool blankets & quilts",
      "Wooden wardrobe & open shelving",
      "Attached washroom & geyser",
    ],
    photos: [
      {
        src: "/img/stay/room4-main.webp",
        alt: "Wide panoramic view of the Hearth Family Suite showing both beds, arched white beams, and corner stone fireplace",
        caption:
          "Expansive suite layout with arched timber ceiling and hearth.",
      },
      {
        src: "/img/stay/room4-hearth.webp",
        alt: "Corner stone fireplace beside the extra bed with folded wool blankets and curated wooden wall shelf",
        caption: "The corner stone hearth, extra bed, and stacked winter woolens.",
      },
      {
        src: "/img/stay/room4-bed.webp",
        alt: "Main double bed framed by a classic recessed wall alcove with warm bedside lamp and kettle table",
        caption: "Recessed alcove bed with warm reading lamp and tea corner.",
      },
      {
        src: "/img/stay/room4-washroom.webp",
        alt: "Attached washroom for the Hearth Family Suite with wide tiled interior, vessel basin, mirror, and rain shower",
        caption: "Generous attached family washroom with hot water and rain shower.",
      },
    ],
  },
];

export default function StayPage() {
  return (
    <ExplorePageShell>
      <StayPageHeader />

      {/* Quick Room Index Jump Bar */}
      <RoomQuickJump />

      {/* Main Heritage House Rooms */}
      <section id="main-house" className="scroll-mt-20" aria-label="Main House Rooms">
        {MAIN_HOUSE_ROOMS.map((room, idx) => (
          <RoomDetailBlock
            key={room.id}
            room={room}
            reversed={idx % 2 === 1}
            isLast={idx === MAIN_HOUSE_ROOMS.length - 1}
          />
        ))}
      </section>

      {/* Dedicated Secluded Mud House Sanctuary */}
      <MudHouseSection />

      {/* Practical Stay Details */}
      <HouseEssentialsSection />

      {/* Closing CTA Banner */}
      <FinalInquiryBanner
        variant="wall"
        backgroundImage="/img/cta-brick-wall.webp"
        objectPositionClass="object-[78%_50%]"
        whatsAppMessage="Hi Orchard Oasis, I was browsing the rooms & Mud House and would love to check availability."
      />
    </ExplorePageShell>
  );
}
