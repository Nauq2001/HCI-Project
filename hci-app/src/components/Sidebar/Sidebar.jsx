import logo from "../../assets/logo.png"
import { FaRegClock } from "react-icons/fa";
import { AiOutlineBars } from "react-icons/ai";
import { BsPeople } from "react-icons/bs";
import { RiMedicineBottleLine } from "react-icons/ri";
import { LiaFacebookMessenger} from "react-icons/lia";

import { useState} from "react";


function Sidebar() {

    const [active, setActive] = useState(0);

    const buttons = [
        { id: 0, label: 'Overview', icon: <FaRegClock className="w-6 h-6 text-black" />},
        { id: 1, label: 'Appointment', icon: <AiOutlineBars className="w-6 h-6 text-black" /> },
        { id: 2, label: 'Patients', icon: <BsPeople className="w-6 h-6 text-black" /> },
        { id: 3, label: 'Medicine', icon: <RiMedicineBottleLine className="w-6 h-6 text-black" /> },
        { id: 4, label: 'Messengers', icon: <LiaFacebookMessenger className="w-6 h-6 text-black" /> }
    ]

    return (
        <>
            <div className="w-60 mx-auto h-screen bg-[#F4F8FF] flex flex-col p-3 gap-2">
                {/* Doctor Logo */}
                <div className="w-52 h-16 bg-[#F4F8FF] flex items-center justify-start gap-2 p-3">
                    <img src={logo} alt="logo" className="w-11 h-10 rounded-full"/>
                    <span className="text-xl font-bold">Doctor Dashboard</span>
                </div>

                {buttons.map((btn) => (

                    <div key={btn.id} onClick={() => setActive(btn.id)}
                         className={`w-52 h-16 flex items-center justify-start gap-2 p-3 rounded-3xl cursor-pointer
                            transition-all duration-300 group
                            ${active === btn.id
                             ? 'bg-[#7FD9F7] scale-[1.03]'
                             : 'bg-white hover:bg-[#d2f2fd] hover:scale-[1.02]'}
            `}>

                        <div className="w-14 h-14 flex items-center justify-center transition-all duration-300">
                            <div className="w-10 h-10 bg-white flex items-center justify-center rounded-xl">
                                {btn.icon}
                            </div>
                        </div>

                        <span className="text-black font-medium">{btn.label}</span>

                    </div>
                ))}

            </div>
        </>
    )
}

export default Sidebar;
