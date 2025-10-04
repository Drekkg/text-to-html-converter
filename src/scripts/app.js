function convertTextToHTML() {
   
 const inputText1 = document.getElementById('textInput1').value;
 const inputText2 = document.getElementById('textInput2').value;
 const inputText3 = document.getElementById('textInput3').value;
 const inputText4 = document.getElementById('textInput4').value;
 const chord1 = document.getElementById('chord1').value;
 const chord2 = document.getElementById('chord2').value;
 const chord3 = document.getElementById('chord3').value;
 const chord4 = document.getElementById('chord4').value;
 
 const outputDiv = document.getElementById('htmlOutput');
 const resetButton = `<button id="reset">Reset</button>`
 document.getElementById('resetButton').innerHTML = resetButton;
   

    const htmlText = ` <div class="lyric-block">
      <div class="chord-container">
      <span>${chord1}</span> 
      <span>${inputText1}</span>
      </div>
      <div class="chord-container">
        <span>${chord2}</span>
     <span>${inputText2}</span>
     </div>
    </div>
    <div class="lyric-block">
      <div class="chord-container">
      <span>${chord3}</span> 
      <span>${inputText3}</span>
      </div>
      <div class="chord-container">
        <span>${chord4}</span>
     <span>${inputText4}</span>
     </div>
    </div> 
    `
    outputDiv.textContent = htmlText;
document.getElementById('reset').addEventListener('click', function() {
  const userConfirm = confirm("clear HTML?");
  if (userConfirm) {
      location.reload();}
    });
}

document.getElementById('convertButton').addEventListener('click', convertTextToHTML);
