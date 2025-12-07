'use client'
import { useState, useEffect } from "react";
import getSensorValue from "../api/getSensorValue";
import { RefreshIcon } from "./icons/Icon";

export const SensorData = () => {
    const [temperature, setTemperature] = useState(0);
    const [humidity, setHumidity] = useState(0);
    const [smoke, setSmoke] = useState<string | null>("low");

    useEffect(() => {
        async function init() {
           const value = await getSensorValue();
           setTemperature(value.temp)
           setHumidity(value.hum)
           setSmoke(value.smoke > 38 ? "high" : "low")
        }
        init();
    }, []);

    const handleClick = () => {

    }

    return (
        <div>
            <button className={`bg-primary-200 h-[70px] w-[70px] relative text-primary-800 py-2 px-2
                rounded-full shadow-lg hover:shadow-xl transition duration-300 ease-in-out`} onClick={handleClick}>
                <div className="flex items-center absolute justify-center">
                    <RefreshIcon />
                </div>
            </button>
            <div className="font-[mont] font-bold text-xl text-left text-primary-200">
                Current Temperature : {temperature} Celcius<br/>
                Current Humidity : {humidity} <br/>
                Smoke Level : {smoke} 
            </div>
        </div>
    );
};