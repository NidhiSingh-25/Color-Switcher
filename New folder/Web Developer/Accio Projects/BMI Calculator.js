const form=document.querySelector("form");

form.addEventListener("submit",(e)=>{
    e.preventDefault();

    const height=Number(document.querySelector("#height").value);
    const weight=Number(document.querySelector("#weight").value);
    const result=document.querySelector("#result");
    const remark=document.querySelector("#remark");
    console.log(height,weight);

    if(isNaN(height) ||height<=0)
    {
       result.innerHTML=`Please Enter Valid Height ${height}`;
    }

    if(isNaN(weight) ||weight<=0)
    {
       result.innerHTML=`Please Enter Valid Weight ${weight}`;
    }

    else{
        const bmi= (weight/((height*height)/10000)).toFixed(2);
        result.innerHTML=`<span> <b> ${bmi} </b> </span>`;

        if(bmi<18)
        {
            remark.innerHTML=`<div> You are Underweight </div>`
        }
        else if(bmi>24)
        {
            remark.innerHTML=`<div> You are Overweight </div>`
        }
        else{
            remark.innerHTML=`<div> Good! You are Healthy </div>`
        }
    }

})