alert("------------------------------ATM SIMULATOR-------------------------------");

let pin=parseInt(prompt("Enter your pin:"));


let balance=100000;

if(pin===1234){
    let choice=prompt("Enter Your choice:\n(a)Withdraw\n(b)Deposit\n(c)Check Balance:");

    if(choice==='a'){
        let withdraw_amount=prompt("Enter your amount:");

        if(withdraw_amount<=balance && withdraw_amount>0){
            let new_balance=balance-withdraw_amount;
            alert("Your New balance after withdrawal:"+new_balance);
        }
        else if(withdraw_amount<=0){
            alert("Invalid input amount for withdrawing");
        }

        else{
            alert("Your balance amount is less than your current withdrawal amount");
        }
    }

    else if(choice==='c'){
        alert("Your current balance:"+balance);
    }

    else if(choice==='b'){
        let deposit_amount=prompt("Enter your deposit amount:");

        if(deposit_amount>0){
            balance=balance+deposit_amount;
            alert("Your current balance after deposit"+balance);
        }
        else{
            alert("Invalid deposit amount, Please enter valid deposit amount");
        }
    }

    else{
        alert("Invalid option, please enter a correct option");

    }


}

else{
    alert("Incorrect pin");

}
