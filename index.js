const rateNumbers = document.querySelectorAll(".number");
const submitBtn = document.getElementById("submit");
const result = document.querySelector(".rate-result");
const rateItems = document.querySelector(".rate-items");
const resultInfo = document.querySelector(".result-info");


rateNumbers.forEach((rate) =>{
    rate.onclick = function() {
        submitBtn.onclick = function(){
        rate = rateNumbers.textContent = rate.textContent;
        result.textContent = `You selected ${rate} out of 5`;
        viewResult();
        }
        
    }
})

function viewResult() {
    rateItems.innerHTML = resultInfo.innerHTML;
}