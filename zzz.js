function calculate() {

  let poly = document.getElementById("poly").value;


  let pull = poly / 160;


  document.getElementById("result").innerHTML =
    "가능한 뽑기 수 : " + pull + "회";

}


