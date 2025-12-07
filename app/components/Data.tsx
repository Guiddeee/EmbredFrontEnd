'use client'
import { useState, useEffect } from "react";
import getSensorValue from "../api/getSensorValue";
import { RefreshIcon } from "./icons/Icon";

// 1. สร้าง Type เพื่อให้ Code ปลอดภัยขึ้น (Optional)
type SensorDataResponse = {
    temp: number;
    hum: number;
    smoke: number;
};

export const SensorData = () => {
    const [temperature, setTemperature] = useState(0);
    const [humidity, setHumidity] = useState(0);
    const [smoke, setSmoke] = useState<string | null>("low");
    
    const [isLoading, setIsLoading] = useState(false); 
    const [isError, setIsError] = useState(false);    

    async function fetchSensorData() {
        try {
            setIsLoading(true);
            setIsError(false);

            // สมมติว่า getSensorValue return Promise<SensorDataResponse>
            const value:SensorDataResponse = await getSensorValue(); 
            
            setTemperature(value.temp);
            setHumidity(value.hum);
            setSmoke(value.smoke > 38 ? "high" : "low");

        } catch (error) {
            console.error("Failed to fetch sensor data:", error);
            setIsError(true);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        fetchSensorData();
        const interval = setInterval(fetchSensorData, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div>
            <button 
                onClick={fetchSensorData}
                disabled={isLoading}
                className={`
                    bg-primary-200 h-[70px] w-[70px] 
                    flex items-center justify-center 
                    text-primary-800 rounded-full shadow-lg 
                    hover:shadow-xl hover:scale-105 active:scale-95
                    transition-all duration-300 ease-in-out
                    ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
                `} 
            >
                {/* เพิ่ม Animation หมุนติ้วๆ ตอนโหลด */}
                <div className={isLoading ? "animate-spin" : ""}>
                    <RefreshIcon />
                </div>
            </button>

            <div className="font-[mont] font-bold text-xl text-left text-primary-200 mt-4 space-y-2">
                {isError ? (
                    <p className="text-red-500">Connection Failed. Try again.</p>
                ) : (
                    <>
                        <p>Current Temperature : {isLoading ? "..." : temperature} °C</p>
                        <p>Current Humidity : {isLoading ? "..." : humidity} %</p>
                        <p>
                            Smoke Level : 
                            <span className={smoke === "high" ? "text-red-500 ml-2" : "text-green-500 ml-2"}>
                                {isLoading ? "..." : smoke}
                            </span>
                        </p>
                    </>
                )}
            </div>
        </div>
    );
};