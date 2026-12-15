import { SiInstagram } from 'react-icons/si';
import { FiMail } from 'react-icons/fi';
import './contact.css';

export default function Contact() {
    return (
        <div id='contact'>
            <div id='contacts-holder'>
                <div className='commissions'>
                    <div className='contact-socials'>
                        <a href='https://www.instagram.com/kmkisiel/' target='_blank' rel='noreferrer'>
                            <SiInstagram className='contact-icon'/> kmkisiel
                        </a>
                        <a href='mailto:katiekisiel6@gmail.com' target='_blank' rel='noreferrer'>
                            <FiMail className='contact-icon'/> katiekisiel6@gmail.com
                        </a>                        
                    </div>
                    <span>Commissions available upon request</span>
                </div>
            </div>
        </div>
    )
}