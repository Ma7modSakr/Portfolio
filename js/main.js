var togglebtn = document.querySelector(".togglebtn");
var nav = document.querySelector(".navlinks");

togglebtn.addEventListener("click", function () {
    this.classList.toggle("click");
    nav.classList.toggle("open");
});

var typed = new Typed(".input", {
    strings:["Data Analyst", "Excel Specialist", "ETL Developer", "Data Entry Specialist"],
    typedSpeed:60,
    backSpeed:55,
    loop:true
})