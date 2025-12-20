import React, { useState } from 'react'
import UserFormCradSubmission from '../UserFormCard/UserFormCradSubmission';
import './userForm.css';


const Userform = () => {
    const [allData, steAllData] = useState([]);
    const [getName, setGetName] = useState('');
    const [getEmail, setGetEmail] = useState('');
    const [getMobileNumber, setGetMobileNumber] = useState('');
    //const [getImage, setGetImage] = useState('');
    const [getBusinessName, setGetBusinessName] = useState('');
    const [getBusinessEmail, setGetBusinessEmail] = useState('');
    const [getBusinessPhone, setGetBusinessPhone] = useState('');
    const [getRole, setGetRole] = useState('');

    const formHandlleSubmit = (e) => {
        e.preventDefault();
        const DataSubmit = {
            Name: getName,
            Email: getEmail,
            Mobile_Number: getMobileNumber,
            //image: URL.createObjectURL(getImage),
            Business_name: getBusinessName,
            Business_email: getBusinessEmail,
            Business_phone: getBusinessPhone,
            Role: getRole
        };

        steAllData(userItem => [...userItem, DataSubmit]);

        setGetName('');
        setGetEmail('');
        setGetMobileNumber('');
        //setGetImage('');
        setGetBusinessName('');
        setGetBusinessEmail('');
        setGetBusinessPhone('');
        setGetRole('Owner');
    }

    return (
        <>
             <div className='parent_div_cls'>
                <form action="" method="get" onSubmit={formHandlleSubmit}>
                    <fieldset>
                        <legend>User Form</legend>
                        <input className='comman-form-cls' value={getName} onChange={(e) => setGetName(e.target.value)} type="text" name="Enter Your Name" required placeholder='Enter Your Name' id="" />
                        <input className='comman-form-cls' value={getEmail} onChange={(e) => setGetEmail(e.target.value)} type="email" name="Enter Your Email" required placeholder='Enter Your Email' id="" />
                        <input className='comman-form-cls' value={getMobileNumber} onChange={(e) => setGetMobileNumber(e.target.value)} type="tel" pattern="[0-9]{10}" name="Enter Your Mobile Number" required placeholder='Enter Your Mobile Number' id="" />
                        {/* <input type="file" onChange={(e) => setGetImage(e.target.files[0])} name="Enter Your Image" accept="image/*" alt="" /> */}
                        <h3>Business Information</h3>
                        <input className='comman-form-cls' value={getBusinessName} onChange={(e) => setGetBusinessName(e.target.value)} type="text" name='Business Name' placeholder='Business Name' id="" />
                        <input className='comman-form-cls' value={getBusinessEmail} onChange={(e) => setGetBusinessEmail(e.target.value)} type="email" name="Business Email" placeholder='Business Email' id="" />
                        <input className='comman-form-cls' value={getBusinessPhone} onChange={(e) => setGetBusinessPhone(e.target.value)} type="tel" name="Business Phone" placeholder='Business Phone' id="" />
                        <label htmlFor="Role">Role</label>
                        <select name="Gender" value={getRole} onChange={(e) => setGetRole(e.target.value)} defaultValue={'Owner'} className="comman-form-cls">
                            <option value="Owner">Owner</option>
                            <option value="Manager">Manager</option>
                            <option value="Employee">Employee</option>
                            <option value="Other">Other</option>
                        </select>
                        <div className="btn">
                            <button type='submit'>Submit</button> <button type='reset'>Clear</button>
                        </div>                        
                    </fieldset>
                </form>
            </div>
            <UserFormCradSubmission DataSubmit={allData} />
        </>
    );
}

export default Userform
