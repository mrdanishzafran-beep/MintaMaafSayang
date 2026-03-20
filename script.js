const message = 'Aku ngk tau klw kmu sanggup baca ni ke tidak.\nTapi klw kmu baca, aku mau kmu tau aku nyesel bngt nyakitin kmu dan jahatin sma kmu.\n\nAku ngk sedar aku keterlaluan masa tu. Aku tahu aku salah. Aku tau kmu marah bngt sampai block aku di wa.\n\nAku harap kmu boleh unblock aku dan masih terima aku lagi.\n\nMaaf ya sayang.';

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
