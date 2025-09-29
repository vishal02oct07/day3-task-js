alert("--------------------WEB DEVELOPMENT QUIZ APP --------------------");

alert("Rules of the game");

alert("You will be given 3 Multiple choice question");

alert("Each has four option and each right answer carries 1 point and wrong answer carries 0 pionts ");

alert("Max score is 3 in the game");

let score=0;

let q1=parseInt(prompt('What does "CSS" stand for?\n(1)cascading style sheets\n(2)Creative Style Syntax\n(3)Computer Styled Structure\n(4)Central Styling Service'));

switch(q1){
    case 1:
        score=score+1;
        alert("RIGHT ANSWER\nScore:"+score+"/3");
        break;
        
    default:
        alert("WRONG ANSWER\nScore:"+score+"/3");
}

let q2=parseInt(prompt("What does HTML stand for?\n(1)HyperText Markup Language\n(2)High-Tech Machine Language\n(3)Home Tool Management Language\n(4)- Hyperlink Text Management Language"));

switch(q2){
    case 1:
        score=score+1;
        alert("RIGHT ANSWER\nScore:"+score+"/3");
        break;

    default:
        alert("WRONG ANSWER\nScore:"+score+"/3");
}

let q3=parseInt(prompt("What is the use of javascript?\n(1)To create interactive and dynamic web pages\n(2)To design database schemas\n(3)To manage server hardware\n(4)To edit images and videos directly in HTML"));

switch(q3){
    case 1:
        score=score+1;
        alert("RIGHT ANSWER\nFinal Score:"+score+"/3");
        break;

    default:
        alert("WRONG ANSWER\nFinal Score:"+score+"/3");
}