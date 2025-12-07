// import dotenv from 'dotenv';
// dotenv.config('.config');
// const ESP_API=process.env.ESP_API
// const { ESP_IP_ADDRESS } = process.env;
// export default async function sendAudioFile(audio, filename = `recording-${Date.now()}.wav`){
//     // console.log(audio)
//     // console.log (ESP_IP_ADDRESS)
//     const formData = new FormData();
//     formData.append('file', audio, filename);
//     console.log(formData)
//     const response = await fetch(`${ESP_API}/api/upload`, {
//         method: 'POST',
//         body: formData
//     });
//     const result = await response.json();
//     console.log(555)
//     console.log(result)
//     return result ;
// }

// ไม่ต้องใช้ IP แล้ว ยิงเข้า localhost ผ่าน proxy แทน
// const ESP_API='http://10.184.2.148' <-- ลบอันนี้ออก

export default async function sendAudioFile(audio, filename = `recording-${Date.now()}.wav`){
    const formData = new FormData();
    formData.append('file', audio, filename);
    
    // เปลี่ยน URL เป็น Path ที่เราตั้งไว้ใน next.config.mjs
    // สังเกตว่าไม่ต้องมี http://... เพราะมันคือ path ในเว็บตัวเอง
    const response = await fetch('/api/proxy/upload', { 
        method: 'POST',
        body: formData
    });
    const textResult = await response.text();

    const result = { message: textResult }; 
    return result;
}