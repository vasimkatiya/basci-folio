import React, { useRef } from 'react'
import emailjs from '@emailjs/browser';

const Contact = ({name,setName,email,setEmail,desc,setDesc}) => {
    
    const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm('service_3if91ih', 'template_0bbyb5v', form.current, {
        publicKey: 'Yzdu_9rQWsfxSxloD8LhK',
      })
      .then(
        () => {
          console.log('SUCCESS!');
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
  };

  return (
    <div className="contact">
        <h1 className="heading">
            Contact
        </h1>
        <div className="form-container">
            <form onSubmit={()=>{
                sendEmail();
            }}>
                <div className="field">
                    <p>Full Name</p>
                <input type="text"  value={name} onChange={(e)=>{
                    setName(e.target.value)
                }} placeholder='Full Name'/>
                </div>
                <div className="field">
                <p>Email :</p>
                <input type="emial" placeholder='example@email.com' name='name' value={email} onChange={(e)=>{
                    setEmail(e.target.value)
                }}/>
                </div>

                <div className="field">
                    <p>Description :</p>
                <textarea name="message" id="" placeholder='purpose of contact' value={desc} onChange={(e)=>{
                    setDesc(e.target.value)
                }}></textarea>
                </div>
                <button type="submit">Send</button>
                {/* <p>{result}</p> */}
            </form>
        </div>
    </div>
  )
}

export default Contact