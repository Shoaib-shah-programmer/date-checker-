function show(){
    let userInp=document.getElementById('user').value;

    if(userInp){
        let current= new Date(userInp);
        let day= current.getDay();
        let date= current.getDate();
        let month= current.getMonth();
        let year= current.getFullYear();

        let week=["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
        let monthname=["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
        
        document.getElementById("result").innerHTML=
        `Day: ${week[day+1]}, Date: ${date+1}, Month: ${monthname[month]}, Year ${year} `
    }else{
        document.getElementById("result").innerHTML="please select date"
    }
}