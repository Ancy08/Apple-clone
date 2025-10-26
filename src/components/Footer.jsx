function Footer() {
    return (
        <div className="p-3 flex md:flex-col justify-center items-center">
            <div>
                <p className="break-words">More ways to shop : <span className="text-blue-500 underline">Find an Apple Store</span>  or <span className="text-blue-500 underline">other retailer</span   > near you. Or call <span>000800 040 1966.</span></p>
                <hr className=" my-4 border-gray-300"></hr>
                <p className="md:hidden">India</p>
            </div>

            <div>
                <div className="hidden md:flex gap-10 items-center">
                    <p className="text-gray-500">Copyright © 2025 Apple Inc. All rights reserved.</p>
                    <div className="gap-4">
                        <p>Privacy Policy | Terms of Use | Sales Policy | Legal | Site Map</p>
                    </div>
                    <p>India</p>
                </div>

            </div>
        </div>
    )
}
export default Footer