function Mobile() {
    return (
        <div className="bg-white mx-auto max-w-full min-h-[60vh] text-center  py-5">
            <h1 className="text-black font-bold text-6xl mt-6">iPhone 17</h1>
            <h2 className="text-black mt-4 text-3xl">Magichromatic</h2>
            <div className="flex justify-center items-center gap-10 mt-4">
                <button className="bg-blue-600 text-white border-black font-semibold px-6 py-3 text-xl rounded-3xl">Learn More</button>
                <button className="border border-blue-600  text-blue-500 px-6 py-3 text-xl rounded-3xl">Buy</button>
            </div>
             <div className="flex justify-center items-center mt-10 mb-0 md:flex" >
                <img  className="w-3/4 md:w-1/3 mb-2 md:mb-0" src="https://tse2.mm.bing.net/th/id/OIP.UgfFsu6vBjnQNwbdWggmVAEsCo?pid=Api&P=0&h=220" alt="iphone 17 pro"></img>
            </div>
        </div> 
    )
}
export default Mobile