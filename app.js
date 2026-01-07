let output = document.querySelector("#output");
let allInput = document.querySelectorAll(".leftPart textarea")

let htmlCode,cssCode,jsCode="";

allInput.forEach((curElm , index)=>{
    curElm.addEventListener("keyup",()=>{
        if (index==0) {
            htmlCode = curElm.value;
        }
        if (index==1) {
            cssCode = curElm.value;
        }
        if (index==2) {
            jsCode = curElm.value;
        }
        output.contentDocument.body.innerHTML = htmlCode;

        output.contentDocument.head.innerHTML = `<style>${cssCode}</style>`;

        output.contentWindow.eval(jsCode)
    })
})

 


// output.contentDocument.body.innerHTML="<h1>Hello sameer</h1>"

// output.contentDocument.head.innerHTML = "<style> h1{ background-color:red;} </style>"

// output.contentWindow.eval('let a = 10; let b = 90; alert(a+b)')