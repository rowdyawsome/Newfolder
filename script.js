function calcbtn(e) {
   e.preventDefault();
   const text1 = parseInt(document.getElementById('tex1').value);
   const text2 = parseInt(document.getElementById('tex2').value);
 
   const para = document.getElementById('para');

   if (text1 >= 50 && text2 >= 50) {
      para.innerHTML = "200";
   } else {
      para.innerHTML = '0';
   }
}

document.getElementById('form').addEventListener('submit', calcbtn);