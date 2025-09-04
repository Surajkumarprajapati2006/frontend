import { Link } from "react-router-dom";
function Header(){
    return(
        <>
        <nav className=" bg-gray-700 text-white max-w-full  ">
            <div className="flex justify-between items-center ">
            <div className="text-white text-3xl p-5 cursor-pointer hover:text-red-500 hover:text-4xl transition duration-300 font-bold">LOGO</div>

            <ul className="flex gap-10 p-8 ">
                <li className="hover:text-gray-400  duration-400 active:text-red-400 transition "><a href="/home">Home</a></li>
                <li className="hover:text-gray-400 transition duration-400"><a href="/about">About</a></li>
                <li className="hover:text-gray-400 transition duration-400"><a href="/project">Project</a></li>
                <li className="hover:text-gray-400 transition duration-400"><Link to="/contact">Contact</Link></li>
            </ul>
            </div>
        </nav>
        {/* Main section */}
        {/* <div className="flex flex-col justify-center items-center bg-black max-w-full h-screen">
                <p className="text-8xl font-sarif  text-white text-center ">The best offer on the market <span className="text-blue-500">for your business</span>
                </p>
                <div>
                <button className="mt-15 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-700 transition duration-300 font-bold">Get started</button>
                <button className="text-blue-700 m-10 font-bold hover:text-blue-900">LEARN MORE</button>
                 </div>
                
                

                 <footer className=" w-full bg-gray-800 text-white text-center p-5 fixed bottom-0">
                    <p className="text-white">@2025 My website. All rights reserved:</p>
    
                </footer>

        </div>
         */}
        
       
        </>
    )

}

export default Header;