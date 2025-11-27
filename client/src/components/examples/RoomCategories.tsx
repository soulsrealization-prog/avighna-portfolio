import { RoomCategories } from "../RoomCategories";

export default function RoomCategoriesExample() {
  return <RoomCategories onRoomClick={(r) => console.log("Room clicked:", r.name)} />;
}
