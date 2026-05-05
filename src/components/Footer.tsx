import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
import { TbWorld } from 'react-icons/tb';

const Footer = () => {
    return (
        <footer className='flex justify-between items-center border-t-2 m-auto'>
            <ul className='flex justify-between items-center gap-3 p-4'>
                <li>#182;</li>
                <li><a href="#">Confidentialité</a></li>
                <li>#182;</li>
                <li><a href="#">Conditions générales</a></li>
                <li>#182;</li>
                <li><a href="#">Fonctionnement du site</a></li>
                <li>#182;</li>
                <li><a href="#">Plan du site</a></li>
                <li>#182;</li>
                <li><a href="#">Insfos sur l'entreprise</a></li>
                
            </ul>
            <ul className='flex justify-between items-center gap-2 p-3'>
                <li>
                    <a href="#" className="flex font-bold items-center gap-1">
                        <TbWorld/>
                        <p>Français (FR)</p>
                    </a>
                </li>
                <li>
                    <a href="#" className="font-bold ">
                        £ EUR
                    </a>
                </li>
                <li className='bg-[#484848] p-1'>
                    <a href="" className="text-white text-sm">
                        <FaFacebook/>
                    </a>
                </li>
                <li className='bg-[#484848] p-1'>
                    <a href="" className="text-white text-sm">
                        <FaTwitter/>
                    </a>
                </li>
                <li className='bg-[#484848] p-1'>
                    <a href="" className="text-white text-sm">
                        <FaInstagram/>
                    </a>
                </li>

            </ul>
            
        </footer>
    );
};

export default Footer;