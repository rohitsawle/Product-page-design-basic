let productImg = document.getElementById("productImg");
let btn = document.getElementsByClassName("btn");

for(let i=0; i<btn.length; i++){
    btn[i].addEventListener("click", function() {
        productImg.src = `./image${i + 1}.png`;

        for(let j=0; j<btn.length; j++){
            btn[j].classList.remove("active");
        }
        this.classList.add("active");
    });
}