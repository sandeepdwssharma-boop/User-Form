import { Mail , Phone } from 'lucide-react'
import React from 'react'
import './UserFormCard.css';


const UserFormCradSubmission = ({DataSubmit}) => {
  return (
    <div >
        {
            DataSubmit.map((userContent,index)=>{
               return(
                <div className='card' key={index}>
                    <h2 className='card-title'>{userContent.Name}</h2>
                    <a href={`mailto:${userContent.Email}`} className='card-mail'><Mail size={16} style={{ marginRight: "6px" }} />{userContent.Email}</a>
                    
                    <a href={`tel:${userContent.Mobile_Number}`} className='card-tel' ><Phone size={16} style={{ marginRight: "6px" }} />{userContent.Mobile_Number}</a>
                    {/* <img src={userContent.image} alt="Image Loaded by sometime" width="150"  /> */}
                    <h3 className='card-business-title'>{userContent.Business_name}</h3>
                    <a className='card-business-mail' href={`mailto:${userContent.Business_email}`}><Mail size={16} style={{ marginRight: "6px" }} />{userContent.Business_email}</a>
                    <a className='card-business-tel' href={`tel:${userContent.Business_phone}`}><Phone size={16} style={{ marginRight: "6px" }} />{userContent.Business_phone}</a>
                   <p className='card-role'>Role: {userContent.Role}</p>
                </div>
               )
            })
        }
    </div>
  )
}

export default UserFormCradSubmission

