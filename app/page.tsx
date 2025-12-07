import { Mic } from "./components/Mic";
import getSensorValue  from "../app/api/getSensorValue"
import { SensorData } from "./components/Data";
export default function Home() {
  let Temperature=25;
  let humidity=60;
  let smokeLevel='low';
  const getSensor= async ()=>{
    const response = await getSensorValue()
    Temperature = response.temp
    humidity = response.hum
    smokeLevel = response.smoke
    console.log(response)
  }
  getSensor()
  
  return (
    <div className="flex min-h-screen items-center justify-center">
      <main className="flex min-h-screen w-full flex-col items-center justify-between bg-bg ">
        <div className="flex flex-col gap-5 items-center justify-start py-10">
          <div className="text-yellow-300 text-4xl font-bold text-center font-[BluePrint] bg-danger-200">
            Smart <br/>Assistance <br/>Bot
          </div>
          <div className="flex flex-col items-center">
            <SensorData/>
          </div>
          {/* mic */}
          <div>
            <Mic />
          </div>

        </div>
      </main>
    </div>
  );
}
