document.addEventListener("DOMContentLoaded",()=>{
    const qrText = document.getElementById("qr-text");
    const generateBtn = document.getElementById("generate-btn");
    const downloadBtn = document.getElementById("download-btn");
    const qrcodediv = document.getElementById("qrcode");

    let qrcode = null;

    generateBtn.addEventListener("click",()=>{
        const text = qrText.value.trim();
        if(!text){
            alert("please enter some text or URL");
            return;
        }
        qrcodediv.innerHTML = "";
        qrcode = new QRCode(qrcodediv,{
            text:text,
            width:200,
            height:200,
            colorDark:'#000000',
            colorLight:'#ffffff',
            correctLevel:QRCode.CorrectLevel.H, //if the qr code is damaged 30% it will works. H = 30%
        })
        downloadBtn.style.display = "block"; //the download button will take full width of the display screen
    })
    downloadBtn.addEventListener("click",()=>{
        const canvas = qrcodediv.querySelector("canvas"); //this canvas is shows that that whether qr code is present there or not.
        if(!canvas) return;

         const link = document.createElement("a");  //this element is used for creating the hyperlink tag which is used to navigate
         //to respective page of the url come from that url.
         link.download = "qrcode.png";//this is used for qr code is downloadable with link with the filename i.e qrcode.png
         link.href = canvas.toDataURL("image/png");
         document.body.appendChild(link);
         link.click();
         document.body.removeChild(link);
    })

    qrText.addEventListener("keypress",(e)=>{
        if(e.key === "Enter"){
            generateBtn.click();
        }
    })
})