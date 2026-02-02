

    let images = [];

    const imageInput = document.getElementById("image")
    const button = document.getElementById("btn")
    const imageDIV = document.getElementById("images")


    imageInput.addEventListener("change",function() {
        const selectedFiles = imageInput.files;

        for(let file of selectedFiles){
            images.push(file)
        }
        console.log(images);   
        renderImages();
        imageInput.value="";
    })

  

    function renderImages() {
        imageDIV.innerHTML="";

         for(let i=0; i<images.length; i++){
            const file = images[i]

            const div = document.createElement("div")
            div.className = "img-box"

            const img = document.createElement("img")
            img.src = URL.createObjectURL(file)
            img.style.height = "200px"
            img.style.width = "150px";
           

            const del = document.createElement("span")
            del.innerHTML = '<i class="fa-solid fa-xmark"></i>';
            del.className="delete"
            // del.style.cursor="pointer"
            del.onclick = () =>  {
                images.splice(i, 1)     
                renderImages();
            } 

            // const left = document.createElement("span");
            // left.innerHTML='<i class="fa-solid fa-arrow-left"></i>';
            // left.className="nav"
            // left.onclick = () => {
            //     if(i<images.length - 1){
            //         [images[i],images[i-1]] = [images[i-1],images[i]]
            //         renderImages(i) 
            //     }
            // }
            


            // const right = document.createElement("span");
            // right.innerHTML= '<i class="fa-solid fa-arrow-right"></i>'
            // right.className="nav"
            // right.onclick = () => {
            //     if(i<images.length - 1){
            //         [images[i],images[i+1]] = [images[i+1],images[i]]  
            //         renderImages(i)   
            //      }}
                 
            
            button.addEventListener("click", () => {
                if(images.length === 0){
                    alert("Add images first!");
                    return;
                }


                const { jsPDF } = window.jspdf;
                const pdf = new jsPDF();

                images.forEach((file, index) => {
                    const img = new Image();

                    img.src = URL.createObjectURL(file);
                    
                    img.onload = () => {
                        const w = pdf.internal.pageSize.getWidth();
                        const h = (img.height * w) / img.width;
                        if (index !== 0) pdf.addPage();
                        pdf.addImage(img, "JPEG", 0, 0, w, h);
                        if (index === images.length - 1) {
                            pdf.save("images.pdf")
                        }
                    }
                });
            });



            imageDIV.appendChild(div)
            div.appendChild(del)
            div.appendChild(img)
            // div.appendChild(left)
            // div.appendChild(right)
 
        }
    }