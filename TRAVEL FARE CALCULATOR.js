alert("---------------WELCOME TO TRAVEL FARE CALCULATOR----------------");

let distance=parseInt(prompt("Enter your travel distance(in KM):"));

let amt,fare_perKM;

let type_of_transport=prompt("Enter your transport type:\n\n(a)Train\n(b)Bus\n(c)Car");

switch(type_of_transport){

    case'a':
    fare_perKM=7;
    amt=fare_perKM*distance;
    alert("Fare per KM:"+fare_perKM+"\n"+"Distance covered:"+distance+"\n"+"Total fare:"+amt);
    break;


    case'b':
    fare_perKM=10;
    amt=distance*fare_perKM;
    alert("Fare per KM:"+fare_perKM+"\n"+"Distance covered:"+distance+"\n"+"Total fare:"+amt);
    break;

    case'c':
    fare_perKM=20;
    amt=distance*fare_perKM;
    alert("Fare per KM:"+fare_perKM+"\n"+"Distance covered:"+distance+"\n"+"Total fare:"+amt);
    break;

    default:
        alert("Invalid option, please enter a correct option");
}
