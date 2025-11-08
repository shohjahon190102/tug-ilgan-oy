function getMonth(){
let month = Number(document.getElementById("month").value);
let monthname;
switch(month){
    case 1:
        monthname = "Yanvar";
        break;
        case 2:
        monthname = "Fevral";
        break;
        case 3:
        monthname = "Mart";
        break;
        case 4:
        monthname = "Aprel";
        break;
        case 5:
        monthname = "May";
        break;
        case 6:
        monthname = "Iyun";
        break;
        case 7:
        monthname = "Iyul";
        break;
        case 8:
        monthname = "Avgust";
        break;
        case 9:
        monthname = "Sentabr";
        break;
        case 10:
        monthname = "oktyabr";
        break;
       case 11:
        monthname = "Noyabr";
        break;
        case 12:
        monthname = "Dekabr";
        break;
}
document.getElementById("massage").innerHTML = `Siz ${monthname} oyda tug'ilgansiz`; 
}