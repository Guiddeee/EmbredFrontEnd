
export default async function getSensorValue(){
    const response = await fetch('http://10.27.90.208/api/sensor', { 
        method: 'GET',
    });
    const textResult = await response.text();
    console.log(textResult)

    const result = JSON.parse(textResult); 
    return result;
}