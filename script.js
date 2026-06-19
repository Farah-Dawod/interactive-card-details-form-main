const Cardholder=document.querySelector(".Cardholder")
const CardNumber=document.querySelector(".CardNumber")
const cardnumber=document.querySelector(".card-number")
const namee=document.querySelector(".name")
// input
const mm=document.querySelector(".mm")
const yy=document.querySelector(".yy")
const yrCvv=document.querySelector(".inp-lg")
// disaple
const Datemm=document.querySelector(".Datemm")
const Dateyy=document.querySelector(".Dateyy")
const backcvc=document.querySelector(".back-cvc")
const inf=document.querySelector(".inf")
const Confirm=document.querySelector(".Confirm")
const Continue = document.querySelector(".Continue");
const completed=document.querySelector(".completed")
const wrongnum=document.querySelectorAll(".Wrong")


function view(inputView,displayView) {
    inputView.addEventListener("input",function(){
   displayView.textContent=inputView.value

    })
    }
   view ( Cardholder,namee)
   view ( CardNumber,cardnumber)
   view ( yy,Dateyy )
   view ( mm,Datemm )
   view (yrCvv,backcvc)
//    view ( CardNumber.value,cardnumber)

function complete(){

Confirm.addEventListener("click",function(e){
    const pattern=/^\d{16}$/
    const value= CardNumber.value.replace(/\s/g,"") 
    cardnumber.textContent=value
let hasError = false;
    function error(Wronginput,field,condiction){
    if(condiction){
     hasError = true;
    Wronginput.classList.add("error")
    field.classList.remove("hidden")

    
    }else{
         Wronginput.classList.remove("error")
             field.classList.add("hidden")

    }

   } 
   error(mm,mm.nextElementSibling,mm.value===""||isNaN(mm.value))
   error(yy,yy.nextElementSibling,yy.value===""||isNaN(yy.value))
   error(Cardholder,Cardholder.nextElementSibling,Cardholder.value==="")
   error(yrCvv,yrCvv.nextElementSibling,yrCvv.value===""||isNaN(yrCvv.value))
   error(CardNumber,CardNumber.nextElementSibling,!pattern.test(value))
   if(hasError === false){
  inf.classList.add("hidden")
 completed.classList.remove("hidden")

   }
   
})
}
complete()
Continue.addEventListener("click", ()=> location.reload())