function test_grade(score)
{
let grade
switch(true)
{
    case (score>=90):
        grade='A'
                 break;
    case (score>=80):
        grade='B'
        //console.log(test_grade(83))
            break;
        
    case(score>=70):
    grade='c'
        //console.log(test_grade(74))
        break;
    default:
        grade='FAIL'
        console.log("FAIL")
}
return grade

}
console.log(test_grade(95))
console.log(test_grade(83))
console.log(test_grade(44))



    



    