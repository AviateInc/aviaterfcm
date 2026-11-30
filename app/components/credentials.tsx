import Image from "next/image";
import GSA from "../../public/NewGSALogo.png";
import DVBE from "../../public/DVBE_2017327.png";
import HubZone from "../../public/hubzone.png";
import SDVOSB from "../../public/SDVOSB.png";

export default function CredentialsComponent() {
    return (
        <div className="bg-linear-to-r from-slate-400/25 via-slate-200/20 to-blue-600/25 flex flex-col md:flex-row items-center justify-evenly py-4">
            
                <div className="px-4">
                    <Image 
                        src={ GSA } 
                        alt="GSA Logo" 
                        className="w-38.75 [filter:brightness(1.15)_drop-shadow(-0.5px_-0.5px_0_rgba(255,255,255,0.3))_drop-shadow(1px_1px_0_#0b1728)_drop-shadow(2px_2px_0_rgba(0,0,0,0.45))_drop-shadow(0_5px_4px_rgba(0,0,0,0.35))]"
                    />
                </div>
                
                <div className="p-4">
                    <Image 
                        src={ DVBE } 
                        alt="DVBE Logo" 
                        className="w-48.75 [filter:brightness(1.15)_drop-shadow(-0.5px_-0.5px_0_rgba(255,255,255,0.3))_drop-shadow(1px_1px_0_#0b1728)_drop-shadow(2px_2px_0_rgba(0,0,0,0.45))_drop-shadow(0_5px_4px_rgba(0,0,0,0.35))]"
                    />
                </div>
                
                <div className="px-4">
                    <Image 
                        src={ HubZone } 
                        alt="HubZone Logo" 
                        className="w-76.25 [filter:brightness(1.15)_drop-shadow(-0.5px_-0.5px_0_rgba(255,255,255,0.3))_drop-shadow(1px_1px_0_#0b1728)_drop-shadow(2px_2px_0_rgba(0,0,0,0.45))_drop-shadow(0_5px_4px_rgba(0,0,0,0.35))]"
                    />
                </div>
                
                <div className="px-4">
                    <Image 
                        src={ SDVOSB } 
                        alt="SDVOSB Logo"
                        className="w-38.75 [filter:brightness(1.15)_drop-shadow(-0.5px_-0.5px_0_rgba(255,255,255,0.3))_drop-shadow(1px_1px_0_#0b1728)_drop-shadow(2px_2px_0_rgba(0,0,0,0.45))_drop-shadow(0_5px_4px_rgba(0,0,0,0.35))]" 
                    />
                </div>
        </div>
    );
}
