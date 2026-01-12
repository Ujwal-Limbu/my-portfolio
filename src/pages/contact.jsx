import {useTypewriter,Cursor} from "react-simple-typewriter"
import  hello from '../assets/homeimages/hello.png'
import Button from "../components/button"
function Contact() {
    const [text]= useTypewriter({
        words:["Hello","Namaste🙏","Sewaro"],
        loop:{},
        typeSpeed:120,
        deleteSpeed:80,
    })
     const handleSubmit = (e) => {
  e.preventDefault(); //  prevents default behavior
  console.log("Form submitted");
};
    return (
        <>

        <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-3 items-center justify-center mt-6 '>
            <div className='flex flex-col items-center justify-center h-40'>
            <span className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1d6bd8]">{text}<span className="text-amber-700"><Cursor cursorStyle="|"/></span></span>
          
            </div>
            <div  className=' flex items-center justify-start h-40 '>
         <img src={hello} alt="" className="w-40 md:w-56 lg:w-64 h-auto max-w-full hello-wave"/>        
    </div>
        </div>
  <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 items-center justify-center mt-2 mb-5 md:mb-0 lg:mb-0 border-gray-500'>
   <div className="flex flex-col items-center justify-center p-6 rounded-2xl">
             <h1 className="font-bold text-2xl md:text-3xl lg:text-4xl text-gray-900">CONTACT ME</h1>
            <div className="pl-3 text-sm text-gray-900">
             <p><i className="fa-solid fa-paper-plane"></i>ujwallimbtt@gmail.com</p>
            <p> <i className="fa-regular fa-phone"></i>9761757455</p></div>
    </div>
            <div className=' flex flex-col items-center md:items-start lg:items-start justify-center h-50 md:h-70 lg:h-80'>
                <form action="" onClick={handleSubmit} className="flex flex-col  justify-center">
                    <input type="text" name="Name" placeholder="Enter your name" className="w-90 px-1 py-2 rounded-md border border-gray-400 text-gray-800 placeholder-gray-500 outline-none focus:border-gray-600"/>
                    <input type="email" name="Email" placeholder="Enter your email" className="w-90 px-1 py-2 rounded-md border border-gray-400 text-gray-800 placeholder-gray-500 outline-none focus:border-gray-600 mt-2"/>
                    <textarea name="msg" id="message" className="w-full px-1 py-2  border border-gray-400 rounded-md text-gray-800 placeholder-gray-500 outline-none resize-none focus:border-gray-600 mt-2" placeholder="enter your msg"></textarea>
                    <button type="submit" style={{width:"60px",color:"black", border:"1px solid black",boxShadow:"none", marginTop:"10px" ,padding:"3px"}}>Send</button>
                </form>
            </div>
        </div>
        </>
    )
}

export default Contact
