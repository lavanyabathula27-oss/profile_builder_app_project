import React, { useState } from 'react'

const emptyForm ={ 
    name :'',
    role:'',
    email :'',
    location :'',
    skill :'',
    about :'',    

}
const inputClasses =
  "w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500";

 const labelClasses =
  "block text-gray-700 font-medium mb-2 mt-5";

const ProfileForm = ({addProfile}) => {

const [formData, setFormData] = useState(emptyForm)


const submitHandler=(e) => {
  e.preventDefault()
    addProfile(formData)
    setFormData({...emptyForm})
}

const onChangeHandler =(e) =>{
   setFormData({...formData, [e.target.name]: e.target.value})
}

  return (
    <form onSubmit={submitHandler}   className="max-w-3xl">
      <h2 className="text-4xl font-bold mb-8"> Create a profile</h2> 

      <label className={labelClasses}>Name</label>
      <input className={inputClasses} name='name' value={formData.name} onChange ={onChangeHandler} placeholder='Your name' type='text' />

      <label className={labelClasses}>Role</label>
      <input className={inputClasses} name='role' value={formData.role} onChange ={onChangeHandler}  placeholder='front-end developer' type='text' />

      <label className={labelClasses}>Email</label>
      <input className={inputClasses} name='email' value={formData.email} onChange ={onChangeHandler} placeholder='your.email@example.com' type='text' />

      <label className={labelClasses}>Location</label>
      <input className={inputClasses} name='location' value={formData.location} onChange ={onChangeHandler} placeholder='Hyderabad, Telangana' type='text' />

      <label className={labelClasses}>Skill</label>
      <input className={inputClasses} name='skill' value={formData.skill} onChange ={onChangeHandler} placeholder='React, MongoDB' type='text' />

      <label className={labelClasses}>About</label>
      <textarea rows={3} className={inputClasses} name='about' value={formData.about} onChange ={onChangeHandler} placeholder='Tell us about yourself' type='text' />

<button type='submit'  className="mt-8 bg-rose-700 hover:bg-rose-900 text-white px-8 py-3 rounded-lg font-medium transition"> Submit</button>

    </form>
  )
}

export default ProfileForm