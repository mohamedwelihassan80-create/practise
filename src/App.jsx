import React, { useState } from 'react';




function App() {
  const [form, setForm] = useState({
    firstname: "",
    lastname:  "",
    email:"",
    queryType:"support",
    message:"",
    consent:false
    
  })
  function handleSubmit(e){
    e.preventDefault()
  }

  return (
    
   <div className='min-h-screen bg-green-100 flex items-center justify-center'>
    
   <form onSubmit={handleSubmit} className=' bg-white w-full flex flex-col gap-4 rounded-xl p-4 shadow-md max-w-lg'>
    <h1 className=' text-gray-800 text-2xl font-bold'>Contact Us</h1>



    
    <div className='grid grid-cols-2 gap-3'>
        <div>
          <label className='text-sm font-medium required-label'>First Name </label>
          <input onChange={(e) => setForm({...form, firstname: e.target.value })}  value = {form.firstname} className='p-3 w-full border rounded-lg' type='text' required
       />
        </div>
      
    
    
     
      <div>
        <label className='text-sm font-medium required-label'>Last Name </label>
        <input onChange={(e) => setForm({...form, lastname: e.target.value})}  value = {form.lastname} className='p-3 w-full border rounded-lg' type='text' required
    />
      </div>
      </div>
     

    
    
    
    
   
    <div>
      <label className='text-sm font-medium required-label'>Email Address </label>
       <input onChange={(e) => setForm({...form, email: e.target.value})}  value={form.email}  className='w-full p-3 border rounded-lg'  type='email' required
    />
    </div>
   
   
    
    
   
    
      <div>
       <label className='text-sm font-medium required-label'>Query Type </label>
       <div className='flex mt-2 gap-4'>
       <label className='flex items-center gap-2 p-3 border rounded-lg w-full cursor-pointer'>
        <input onChange={(e)=>  setForm({...form, queryType: e.target.value})}  value={"general"}  checked ={form.queryType === "general"}  name='queryType'  type='radio'

        />
        General Enquiry
        </label>    
      
      <label className='flex items-center gap-2 p-3 border rounded-lg w-full cursor-pointer'>
    <input onChange={(e)=>  setForm({...form,queryType: e.target.value})}  value={"support"} checked = {form.queryType === "support"} name='queryType'   type='radio'
    />
    Support Request
    </label>

  </div>
  </div>
  
  <div>
  <label className='text-sm font-medium required-label'>Message </label>
  <textarea  onChange={(e) => setForm({ ...form, message: e.target.value})} value={form.message} className=' w-full p-3  border rounded-lg h-28'required
   />
   
  </div>
  
  

  

  
  <label className='flex items-center gap-2 text-sm'>

  <input onChange={(e) =>setForm({ ...form, consent: e.target.checked })} type="checkbox" required checked={form.consent} />
  I consent to being contacted by the team
  </label>
  
  

  
  
  <button type='submit' className='bg-green-600 text-white w-full font-medium py-2  rounded-lg'
   >
   Submit

   </button>
  
   </form>

   </div>
   

   
  );

}


  


export default App;
