import SectionHeader from "@/components/helper/SectionHeader"
import DestinationSlider from '@/components/Home/Destination/DestinaitonSlider'

const Destination = () => {
  return (
    <div className="pt-20 pb-20">
      <SectionHeader heading="Exploring Popular Destination"/>
      <div className="mt-14 w-[80%] mx-auto">
        <DestinationSlider/>
      </div>
    </div>
  )
}

export default Destination