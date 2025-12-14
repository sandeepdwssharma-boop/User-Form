import React from 'react'


const UserFormCradSubmission = ({DataSubmit}) => {
  return (
    <div >
        {
            DataSubmit.map((userContent,index)=>{
               return(
                <div key={index}>
                    <h2>{userContent.Name}</h2>
                    <a href={`mailto:${userContent.Email}`}>{userContent.Email}</a>
                    
                    <a href={`tel:${userContent.Mobile_Number}`}>{userContent.Mobile_Number}</a>
                    {/* <img src={userContent.image} alt="Image Loaded by sometime" width="150"  /> */}
                    <h3>{userContent.Business_name}</h3>
                    <a href={`mailto:${userContent.Business_email}`}>{userContent.Business_email}</a>
                    <a href={`tel:${userContent.Business_phone}`}>{userContent.Business_phone}</a>
                   <p>Role: {userContent.Role}</p>
                </div>
               )
            })
        }
    </div>
  )
}

export default UserFormCradSubmission

