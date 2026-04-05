import React from 'react';

const SimpleForm = () => {

    const handleSubmit=(e)=>{
        e.preventDefault()
        console.log(e.target.name.value);
    }
    return (
        <div className='text-center mt-2'>
            <form  className='space-y-2' onSubmit={handleSubmit}>
                <input className='bg-base-300 border border-black' name='name' type="text" />
                <br />
                <input className='btn' type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default SimpleForm;