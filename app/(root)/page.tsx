import LocationList from "@/components/LocationList";
import LocationOverview from "@/components/LocationOverview";
import { consulars } from "@/constants";

const Home = () => <>
    <LocationOverview rating={0} image={""} {...consulars[0]} />

    <LocationList title="Other Locations" locations={consulars} containerClassName="mt-28" />
</>
export default Home;
