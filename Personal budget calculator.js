alert("----------WELCOME TO PERSONAL BUDGET CALCULATOR----------");

let monthly_income=parseInt(prompt("Enter your monthly income:"));

let rent=parseInt(prompt("Enter your monthly Rent:"));

let groceries=parseInt(prompt("Enter your monthly groceries expense:"));

let transport=parseInt(prompt("Enter your monthly transport expense:"));

let monthly_expense=rent+groceries+transport;

alert("Your monthly expense:"+monthly_expense);

if(monthly_expense<monthly_income){
    alert("You are within the budget");
}

else if(monthly_expense==monthly_income){
    alert("You are in the verge of overspending");
}

else{
    alert("You are overspending abd it's alarming");
}

let remaining_balance=monthly_income-monthly_expense;

let percentage_spent=(monthly_expense*100)/monthly_income;

alert("Total expense:"+monthly_expense+"\n"+"Remaining balance:"+remaining_balance+"\n"+"percentage spent from your monthly income:"+percentage_spent+"%");


