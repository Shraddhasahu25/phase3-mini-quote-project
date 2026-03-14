const thought = [ "Time is money", "work hard, dream big", "Health is wealth", "practice makes man perfect", "Experience is the best theacher", "Believe is yourself", "Always be posotive", "work hard, dream big", "Don't stop until you are proud", "Everyday is a good day", "Believe in hard work not is luck", "Dream it, wish it, do it"];
let index = 0;

   function next(quote){
        if(index < thought.length){
        document.getElementById("heading").innerText = thought[index]; 
        index++;
        }
   }
   
   