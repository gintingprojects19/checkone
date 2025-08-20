/*Menu*/
var listmenu=document.getElementById("listmenu");
var clsmenu=document.getElementById("clsmenu");
var leftmenu=document.getElementById("left-menu");
var rightcontent=document.getElementById("right-menu");
var detail=document.getElementById("detail");

listmenu.addEventListener("click",function(){
    clsmenu.style.display="block";
    listmenu.style.display="none";
    leftmenu.style.display="block";

    
;
})
clsmenu.addEventListener("click",function(){
    clsmenu.style.display="none";
    listmenu.style.display="block";
    leftmenu.style.display="none";

    

})
var subnilai=document.getElementById("subnilai");
var nilai=document.getElementById("nilai");
var isipass=document.getElementById("isi-pass");
nilai.addEventListener("click",function(){
    subnilai.style.display="block";
})
var bsa=new Audio("m.mp3");
var bsb=new Audio("w.mp3");
var ljt=document.getElementById("ljt");
var login=document.getElementById("login");
ljt.addEventListener("click",function(){
    if(isipass.value==12){
        bsb.play();
        login.style.display="none"

    }else{
        bsa.play();
        alert("Maaf, password salah. Mungkin guru Anda sudah mengganti dengan password baru");
    }
 
})
/*set video pembelajaran*/
var pilihvid=document.getElementById("pilih-vid");
var checkbtn=document.getElementById("check-btn");
var vidframe=document.getElementById("vid-frame");
var lhvid=document.getElementById("lh-vid");
var vidutama=document.getElementById("vid");
var brd=document.getElementById("brd");
var hideshow=document.getElementById("hideshow");
var ketvidframe=document.getElementById("ket-vid-frame");
var penting=document.getElementById("penting");

checkbtn.addEventListener("click",function(){
    if(pilihvid.value=="a"){
        vidframe.style.display="block";
        vidframe.src="c.mp4";
        ketvidframe.style.display="none";
        penting.style.display="block";
    }
    if(pilihvid.value=="b"){
        vidframe.style.display="block";
        vidframe.src="https://www.youtube.com/embed/7J7f8qbD4Fk";
        ketvidframe.style.display="none";
        penting.style.display="block";
    }
    if(pilihvid.value=="infovideo"){
        ketvidframe.style.display="block";
        vidframe.style.display="none";
        vidframe.src="";
        penting.style.display="none";
    }
})
lhvid.addEventListener("click",function(){
    vidutama.style.display="block";
    vidframe.style.display="none";
    hideshow.style.display="none";
    ketvidframe.style.display="block";
    penting.style.display="none";
})
brd.addEventListener("click",function(){
    vidutama.style.display="none";
    vidframe.src="";
    hideshow.style.display="block";
    ketvidframe.style.display="none";
})




