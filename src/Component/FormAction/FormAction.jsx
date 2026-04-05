import React from 'react';

const FormAction = () => {

    const handleFormAction=(formData)=>{
        console.log(formData.get("name"));
        console.log(formData.get("email"));
    }
    return (
        <div className='text-center mt-2 '>
            <form className='space-x-2' action={handleFormAction}>
                <input className='bg-base-300 border border-black' name='name' type="text" placeholder='Name' />
                <input className='bg-base-300 border border-black' name='email' type="email" placeholder='Email'  />
                <input  className='btn' type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default FormAction;