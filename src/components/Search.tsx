import { IoSearchOutline } from "react-icons/io5";

const Search = () => {
    return (
        <div className="border-b-2 pb-5  border-gray-300">
            <div className="max-w-[670px] shadow-md rounded-full m-auto border border-gray-300 flex items-center gap-3
            overflow-hidden">
                <button className="flex flex-col px-5 py-2 hover:rounded-full hover:bg-gray-200">
                    <p className="text-sm font-bold">Destination</p>
                    <span className="text-sm">Rechercher une destination</span>
                </button>
                <button className="flex flex-col px-5 py-2 hover:rounded-full hover:bg-gray-200">
                    <p className="text-sm font-bold">Depart</p>
                    <span className="text-sm">Quand ?</span>
                </button>
                <button className="flex flex-col px-5 py-2 hover:rounded-full hover:bg-gray-200">
                    <p className="text-sm font-bold">Arrivée</p>
                    <span className="text-sm">Quand</span>
                </button>
                <button className="flex flex-col px-5 py-2 hover:rounded-full hover:bg-gray-200">
                    <p className="text-sm font-bold">Voyageur</p>
                    <span className="text-sm">Ajouter un voyageur</span>
                </button>
                <button className="rounded-full bg-[#ff5a5f] hover:bg-[#fc642d] text-white text-2xl p-3 ">
                    <IoSearchOutline/>
                </button>
                
            </div>
        </div>
    );
};

export default Search;