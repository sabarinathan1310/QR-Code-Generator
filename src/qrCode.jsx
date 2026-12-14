import { useState } from 'react';
import './App.css'
export const QrCode = () =>{
    const [img,setImg] = useState("");
    const [loading,setLoading] = useState(false);
    const [qrData,setQrData] = useState("https://github.com/sabarinathan1310")
    const [qrSize,setQrSize] = useState(150)
    const[error,setError]=useState("")
    async function generateQr(){
        setLoading(true);
        try{
            setError("");
            const url=`https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(qrData)}`;
            const res = await fetch(url);
            if (!res.ok) throw new Error("API ERROR");
            const blob = await res.blob();
            setImg(URL.createObjectURL(blob))
        } catch(e){
            setError("error generating qrcode",e);
        }
        finally{
            setLoading(false);
        }
    }
    function downloadQr(){
        fetch(img)
        .then((response)=>response.blob())
        .then((blob)=>{
            const link = document.createElement("a");
            link.href=URL.createObjectURL(blob);
            link.download="qrcode.png";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        })
        .catch((e)=>{console.log(e)})
        console.log("santa")

    }
    return <div className="app-container">
        <h1>QR Code Generator</h1>
        {loading && <p>Please wait...</p>}
        {error && <p style={{color:"red"}}>{error}</p>}
        {img && <img className="qr-code-image" src={img} alt="qrcode" />}
        <div>
        <label htmlFor="dataInput" className="input-label">
            Data for QR Code:
        </label>
        <input type="text" id="dataInput" placeholder="Enter Data For QR Code" value={qrData} onChange={(e)=>setQrData(e.target.value)}/>
         <label htmlFor="sizeInput" className="input-label">
            image size(e.g., 150):
        </label>
        <input type="text" id="sizeInput" placeholder="Enter Data For QR Code" value={qrSize} onChange={(e)=>setQrSize(e.target.value)}/>
        <div className="btn">
            <button className='generate-btn' disabled={loading} onClick={generateQr}>Generate QR Code</button>
            <button className='download-btn' onClick={downloadQr}>Download QR Code</button>
        </div>
        
    </div>
    <p className='footer'>Designed by <a href="https://github.com/sabarinathan1310">Havoc Sabari</a></p>
    </div>
}