function Veligibe()
{
let t1=document.getElementById('t1').value
if(t1>=18)
{
document.getElementById('t3').value="Eligible"
}
else if(t1= t3)
{
document.getElementById('t3').value="Eligible"
}
else{
    document.getElementById('t3').value="Not-Eligible"
}
}


function Find()
{
let t2=document.getElementById('t2').value
if(t2>0)
{
document.getElementById('t4').value="Positive"
}
else if(t2==0)
{
document.getElementById('t4').value="Zero"
}
else{
    document.getElementById('t4').value="Negative"
}
}


function BigIn()
{
    let A=document.getElementById('a').value
    let B=document.getElementById('b').value
    let C=document.getElementById('c').value

    if ( A > B && A > C)
    {
         document.getElementById('res').value="A is big"
    }
    else if( B > A && B > C)
    {
        document.getElementById('res').value="B is big"
    } 
    else if( B == A && B == C)
    {
     document.getElementById('res').value="All are equal"
    }     
    else 
      {
     document.getElementById('res').value="C is big"
     } 
      
    }


