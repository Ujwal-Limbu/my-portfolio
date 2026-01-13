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
const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = {
    name: e.target.Name.value,
    email: e.target.Email.value,
    message: e.target.msg.value,
  };

  const res= await fetch("https://script.google.com/macros/s/AKfycbw53wdAZ9wx37Lb1MWcOFnuFEcGsFnyjWHJkm8sDwC1AzbnXSkc-n59Vq4A2YNyi6Pt/exec", {
    method: "POST",
    body: JSON.stringify(formData),
  });
   const result = await res.json()
    if(result.success){
        const span=document.getElementById("success")
        span.innerText="message sent successfully!!"
        setInterval(() => {
            span.innerText="";
        }, 3000);
        
        e.target.reset();
    }else{
        alert("something went wrong!!!")
    }
  
};
    return (
        <>
<div className="max-w-6xl mx-auto px-4 mt-24 ">
  <div className="grid grid-cols-1 md:grid-cols-2 items-center ">

    {/* Left Content */}
    <div className="text-white space-y-6">
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold ">
        Let’s <span className="text-blue-400">Connect</span>
      </h1>

      <p className="text-gray-300 text-sm md:text-2xl lg:text-2xl max-w-md">
        Have a project in mind or just want to say hello?  
        My inbox is always open.
      </p>
  {/* email */}
      <div className="text-sm">
        <p className="flex items-center gap-3  font-light">
          <span className="w-9 h-9 rounded-full bg-blue-500/20 flex items-center justify-center">
            <i className="fa-solid fa-paper-plane text-blue-400"></i>
          </span>
           ujwallimbtt@gmail.com
        </p>
{/* phone */}
        <p className="flex items-center gap-3 py-3  font-light">
          <span className="w-9 h-9 rounded-full bg-blue-500/20 flex items-center justify-center">
            <i className="fa-solid fa-phone text-blue-400"></i>
          </span>
          9761757455
        </p>
      </div>
    </div>

    {/* Form Card */}
    <div className="relative">
      {/* Glow */}
      <div className="absolute -inset-1 bg-linear-to-r from-blue-500 to-purple-600 rounded-3xl blur opacity-30 -z-1"></div>

      <div className=" bg-white/90 backdrop-blur-xl rounded-3xl p-8">
        <form onSubmit={handleSubmit} className="space-y-3 ">

          <input type="text" name="Name" placeholder="Your Name" className="w-full px-4 py-3 rounded-xl border border-gray-300  focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition" required/>

          <input type="email" name="Email" placeholder="Your Email" className="w-full px-4 py-3 rounded-xl border border-gray-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition" required/>

          <textarea name="msg" rows="4" placeholder="Your Message" className="w-full px-4 py-3 rounded-xl border border-gray-300 outline-none resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition" required></textarea>
          <div className="relative">
           <div className="absolute -inset-1 bg-linear-to-r from-blue-600 to-purple-500 blur opacity-35 -z-5"></div>
          <button type="submit" className="w-full py-3 rounded-xl bg-linear-to-r from-blue-500 to-purple-600  text-white font-semibold hover:scale-[1.02] transition-transform" >
            Send Message 
          </button>
          </div>
        </form>
        <span id="success" className="text-green-600 text-sm mt-3 block"></span>
      </div>
    </div>

  </div>
</div>

        </>
    )
}

export default Contact
