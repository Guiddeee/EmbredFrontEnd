
export default async function getSensorValue(){
    const response = await fetch('/api/proxy/sensor/sensor', { 
        method: 'GET',
    });
    const textResult = await response.text();
    console.log(textResult)

    const result = JSON.parse(textResult); 
    return result;
}