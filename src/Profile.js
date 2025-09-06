 
 function Profile(){

    return(<>
    <div className="flex justify-center items-center rounded-lg">
    <div className=" h-[600px] w-[400px] border-2 border-black rounded-xl mt-24 bg-slate-900 text-white font-bold"><h1 className="flex justify-self-center">Profile</h1>
    <div className="flex justify-self-center mt-14">
      <p className='border-2 border-black h-[50px] w-[50px] rounded-full'></p>
    <p>Your Name</p>
    </div>
    <div className="flex flex-col gap-12 items-center mt-[30px]">
      <p className="bg-slate-300 text-black w-[300px] flex justify-self-center rounded-lg">name:naman malviya</p>
      <p className="bg-slate-300 text-black w-[300px] flex justify-self-center rounded-lg">address:</p>
      <p className="bg-slate-300 text-black w-[300px] flex justify-self-center rounded-lg" >phone Number</p>
      <div><button className=" text-black flex justify-self-center bg-[rgb(59_130_246_/_0.5)] rounded-lg">change password</button></div>
      <div><button className="bg-[rgb(59_130_246_/_0.5)]  text-black flex justify-self-center rounded-lg">logout</button></div>
    </div>
    </div>
    </div>
    
    </>);
 }
 export default Profile;