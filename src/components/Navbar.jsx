import { FaSearch, FaShoppingBag, FaBars } from "react-icons/fa"
function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-50">
            <div className="bg-[#141313] flex justify-between md:justify-center items-center gap-10 p-5">
                <img className="h-6 text-gray-300" src="https://tse2.mm.bing.net/th/id/OIP._LzA7iL-rEdxaMz6kV0qYwHaHZ?pid=Api&P=0&h=220" alt="Apple logo" ></img>
                <div className=" text-gray-300 hidden md:flex gap-10">
                    <p className="hover:text-white hover:cursor-pointer">Store</p>
                    <p className="hover:text-white hover:cursor-pointer">Mac</p>
                    <p className="hover:text-white hover:cursor-pointer">iPad</p>
                    <p className="hover:text-white hover:cursor-pointer">iPhone</p>
                    <p className="hover:text-white hover:cursor-pointer">Watch</p>
                    <p className="hover:text-white hover:cursor-pointer">Airpods</p>
                    <p className="hover:text-white hover:cursor-pointer">TV & Home</p>
                    <p className="hover:text-white hover:cursor-pointer">Entertainment</p>
                    <p className="hover:text-white hover:cursor-pointer">Accessories</p>
                    <p className="hover:text-white hover:cursor-pointer">Support</p>
                </div>
                <div className="text-gray-300 flex gap-5">
                    <FaSearch className="hover:text-white hover:cursor-pointer" />
                    <FaShoppingBag className="hover:text-white hover:cursor-pointer" />
                    <FaBars className="hover:text-white hover:cursor-pointer md:hidden" />

                </div>
            </div>

        </nav>

    )
}
export default Navbar