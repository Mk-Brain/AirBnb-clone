import { useState } from 'react';
import { SiOpensea, SiCampaignmonitor } from 'react-icons/si';
import { GrOverview } from 'react-icons/gr';
import { MdOutlinePool, MdCabin, MdOutlineSurfing, MdOutlineTwoWheeler } from 'react-icons/md';
import { GiBigDiamondRing, GiFarmTractor, GiRiver, GiCampingTent, GiIsland, GiLuckyFisherman,GiMountainCave, GiGrapes, GiTreeBranch, GiWaterfall, GiCastle,GiWheat,GiYinYang  } from 'react-icons/gi';
import { FaSkiing } from 'react-icons/fa';
import { RiArrowLeftSLine,RiArrowRightSLine } from "react-icons/ri";
import { IoFilterSharp } from "react-icons/io5";

enum ScrollDirection {
  LEFT = 'left',
  RIGHT = 'right'
}

const Categories = () => {

    const [scrollPosition, setScrollPosition] = useState(0)

     const categoriesList = [
    { name: 'Bord de mer', icon: <SiOpensea /> },
    { name: 'Piscines', icon: <MdOutlinePool /> },
    { name: 'Avec vue', icon: <GrOverview /> },
    { name: 'Surf', icon: <MdOutlineSurfing /> },
    { name: 'Luxe', icon: <GiBigDiamondRing /> },
    { name: 'Campagne', icon: <SiCampaignmonitor /> },
    { name: 'À deux roues', icon: <MdOutlineTwoWheeler /> },
    { name: 'À la ferme', icon: <GiFarmTractor /> },
    { name: 'Au pied des pistes', icon: <FaSkiing /> },
    { name: 'Lacs', icon: <GiRiver /> },
    { name: 'Cabanes', icon: <MdCabin /> },
    { name: 'Cabanes perchées', icon: <GiLuckyFisherman /> },
    { name: 'Camping', icon: <GiCampingTent /> },
    { name: 'Ile', icon: <GiIsland /> },
    { name: 'Montagnes', icon: <GiMountainCave /> },
    { name: 'Vignobles', icon: <GiGrapes /> },
    { name: 'Forêts', icon: <GiTreeBranch /> },
    { name: 'Cascades', icon: <GiWaterfall /> },
    { name: 'Châteaux', icon: <GiCastle /> },
    { name: 'Plaines', icon: <GiWheat /> },
    { name: 'Retraite spirituelle', icon: <GiYinYang /> },
  ];

  const scrollWidth = 250
  const maxScrollWith = (categoriesList.length / 2) * scrollWidth

  const handleScroll = (direction: ScrollDirection)=>{

    if(direction === ScrollDirection.LEFT){
        setScrollPosition(Math.max(scrollPosition - scrollWidth, 0))
    }else if(direction === ScrollDirection.RIGHT){
        setScrollPosition(Math.min(scrollPosition + scrollWidth, maxScrollWith - 1000 ))
    }
    //console.log((categoriesList.length / 2) * scrollWidth);
  }
  console.log(scrollPosition);
  
  
  

    return (
        <div className='flex relative pt-6 px-10 items-center gap-3'>
            {
                scrollPosition > 0 && (
                    <button onClick={()=>{handleScroll(ScrollDirection.LEFT)}}
                    className='rounded-full p-1 bg-white border border-black z-10 font-bold flex items-center justify-center
                    text-sm'>
                        <RiArrowLeftSLine/>
                    </button>
                )
            }
            <div className="flex items-center overflow-hidden">
                <div className="flex transition-all" style={{
                    transform: `translateX(-${scrollPosition}px)`
                }}>
                    <div className="flex items-center">
                        {categoriesList.map((category, index)=>(
                            <div key={index} className="w-32 flex-shrink-0">
                                <div className="flex items-center flex-col cursor-pointer border-b-2 border-white 
                                hover:border-b-2 hover:border-[#484848] pb-2">
                                    <span className="text-xl">
                                        {category.icon}
                                    </span>
                                    <span className="text-sm mt-1">
                                        {category.name}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {
                scrollPosition < maxScrollWith - 1000  && (
                    <button onClick={()=>{handleScroll(ScrollDirection.RIGHT)}}
                    className='rounded-full p-1 bg-white border border-black z-10 font-bold flex items-center justify-center
                    text-sm'>
                        <RiArrowRightSLine/>
                    </button>
                )
            }
            <button className="border border-[#000] flex items-center gap-1 rounded-md p-2 cursor-pointer">
                <span><IoFilterSharp/></span>
                <span>Filtre</span>
            </button>
        </div>
    );
};

export default Categories;